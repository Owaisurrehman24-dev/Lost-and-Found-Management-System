// Everything related to Lost & Found posts (items) and their photos.
// Supabase mode: PostgreSQL (table "items"), Storage (bucket "item-images"), Realtime.
// Demo mode: localStorage (see services/mock/mockStore.js).
//
// SECURITY NOTE: the ownership checks below are a convenience. The REAL protection is
// Row Level Security in the database (see supabase/schema.sql).

import supabase from './supabaseClient';
import { isSupabaseConfigured, STORAGE_BUCKET } from '../utils/config';
import { validateImageFile } from '../utils/validators';
import { resizeImageToDataUrl } from '../utils/image';
import { makeId } from '../utils/id';
import * as mock from './mock/mockStore';

const SELECT_WITH_AUTHOR = '*, profiles(full_name)';

// ---------- helpers ----------
function mapRow(row) {
  return {
    id: row.id,
    userId: row.user_id,
    type: row.type,
    title: row.title,
    description: row.description || '',
    category: row.category,
    location: row.location,
    eventDate: row.event_date,
    imageUrl: row.image_url || '',
    imagePath: row.image_path || '',
    status: row.status,
    createdAt: row.created_at,
    authorName: row.profiles?.full_name || 'Community member',
  };
}

function withMockAuthor(item) {
  const author = mock.getUsers().find((u) => u.id === item.userId);
  return { ...item, authorName: author?.fullName || 'Community member' };
}

function toMessage(error) {
  const message = (error?.message || '').toLowerCase();
  if (message.includes('row-level security') || message.includes('permission denied')) {
    return 'You do not have permission to do that.';
  }
  if (message.includes('failed to fetch') || message.includes('network')) {
    return 'Network problem. Please check your internet connection and try again.';
  }
  return error?.message || 'Something went wrong. Please try again.';
}

// Splits "blue back pack" into words; every word must match somewhere.
function getSearchWords(search) {
  return (search || '')
    .replace(/[%,()*\\"]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 5);
}

function matchesWords(item, words) {
  if (words.length === 0) return true;
  const haystack = `${item.title} ${item.description} ${item.location} ${item.category}`.toLowerCase();
  return words.every((word) => haystack.includes(word.toLowerCase()));
}

// ---------- storage (photos) ----------
async function uploadImage(userId, file) {
  const problem = validateImageFile(file);
  if (problem) throw new Error(problem);

  const extension = file.type === 'image/png' ? 'png' : 'jpg';
  // Files live in a folder named after the user id. Storage policies check this folder name.
  const path = `${userId}/${makeId()}.${extension}`;

  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false, cacheControl: '3600' });
  if (error) throw new Error(`Photo upload failed: ${toMessage(error)}`);

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  return { path, url: data.publicUrl };
}

async function removeImage(path) {
  if (!path) return;
  try {
    await supabase.storage.from(STORAGE_BUCKET).remove([path]);
  } catch {
    // Cleanup is best-effort: a leftover file is not worth failing the whole action.
  }
}

// ---------- list / read ----------
// Public feed:  listItems({ search, type, category, limit })           -> active posts only
// My posts:     listItems({ userId, limit })                           -> all my posts
export async function listItems({ search = '', type = 'all', category = 'all', userId = null, limit = 9 } = {}) {
  const words = getSearchWords(search);

  if (isSupabaseConfigured) {
    let query = supabase
      .from('items')
      .select(SELECT_WITH_AUTHOR, { count: 'exact' })
      .order('created_at', { ascending: false });

    if (userId) query = query.eq('user_id', userId);
    else query = query.eq('status', 'active');
    if (type !== 'all') query = query.eq('type', type);
    if (category !== 'all') query = query.eq('category', category);
    words.forEach((word) => {
      query = query.or(
        `title.ilike.%${word}%,description.ilike.%${word}%,location.ilike.%${word}%,category.ilike.%${word}%`
      );
    });

    const { data, error, count } = await query.range(0, Math.max(limit, 1) - 1);
    if (error) throw new Error(toMessage(error));
    return { items: data.map(mapRow), total: count ?? data.length };
  }

  const filtered = mock
    .getItems()
    .filter((item) => (userId ? item.userId === userId : item.status === 'active'))
    .filter((item) => type === 'all' || item.type === type)
    .filter((item) => category === 'all' || item.category === category)
    .filter((item) => matchesWords(item, words))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return { items: filtered.slice(0, limit).map(withMockAuthor), total: filtered.length };
}

export async function getItem(id) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('items')
      .select(SELECT_WITH_AUTHOR)
      .eq('id', id)
      .maybeSingle();
    if (error) {
      if (error.code === '22P02') return null; // not a valid id format
      throw new Error(toMessage(error));
    }
    return data ? mapRow(data) : null;
  }
  const item = mock.getItems().find((i) => i.id === id);
  return item ? withMockAuthor(item) : null;
}

// ---------- create ----------
// Follows the CreatePost contract: upload the optional photo, THEN save the post.
// If anything fails this function throws, so the UI never reports a false success.
export async function createItem({ userId, type, title, category, location, description, eventDate, imageFile }) {
  if (isSupabaseConfigured) {
    let uploaded = null;
    try {
      if (imageFile) uploaded = await uploadImage(userId, imageFile);
      const { data, error } = await supabase
        .from('items')
        .insert({
          user_id: userId,
          type,
          title: title.trim(),
          description: description.trim(),
          category,
          location: location.trim(),
          event_date: eventDate,
          image_url: uploaded ? uploaded.url : null,
          image_path: uploaded ? uploaded.path : null,
        })
        .select(SELECT_WITH_AUTHOR)
        .single();
      if (error) throw error;
      return mapRow(data);
    } catch (error) {
      if (uploaded) await removeImage(uploaded.path); // don't leave an orphan photo behind
      throw new Error(toMessage(error));
    }
  }

  let imageUrl = '';
  if (imageFile) {
    const problem = validateImageFile(imageFile);
    if (problem) throw new Error(problem);
    imageUrl = await resizeImageToDataUrl(imageFile);
  }
  const item = {
    id: makeId(),
    userId,
    type,
    title: title.trim(),
    description: description.trim(),
    category,
    location: location.trim(),
    eventDate,
    imageUrl,
    imagePath: '',
    status: 'active',
    createdAt: new Date().toISOString(),
  };
  mock.saveItems([item, ...mock.getItems()]);
  return withMockAuthor(item);
}

// ---------- update ----------
// options: { imageFile, removeImage, previousImagePath }
export async function updateItem(id, currentUserId, fields, options = {}) {
  const { imageFile = null, removeImage: shouldRemoveImage = false, previousImagePath = '' } = options;

  if (isSupabaseConfigured) {
    let uploaded = null;
    try {
      const patch = {
        type: fields.type,
        title: fields.title.trim(),
        description: fields.description.trim(),
        category: fields.category,
        location: fields.location.trim(),
        event_date: fields.eventDate,
      };
      if (imageFile) {
        uploaded = await uploadImage(currentUserId, imageFile);
        patch.image_url = uploaded.url;
        patch.image_path = uploaded.path;
      } else if (shouldRemoveImage) {
        patch.image_url = null;
        patch.image_path = null;
      }

      const { data, error } = await supabase
        .from('items')
        .update(patch)
        .eq('id', id)
        .eq('user_id', currentUserId)
        .select(SELECT_WITH_AUTHOR)
        .single();
      if (error) {
        if (error.code === 'PGRST116') throw new Error('Post not found, or you are not allowed to edit it.');
        throw error;
      }
      if (uploaded || shouldRemoveImage) await removeImage(previousImagePath);
      return mapRow(data);
    } catch (error) {
      if (uploaded) await removeImage(uploaded.path);
      throw new Error(toMessage(error));
    }
  }

  const items = mock.getItems();
  const existing = items.find((i) => i.id === id);
  if (!existing || existing.userId !== currentUserId) {
    throw new Error('Post not found, or you are not allowed to edit it.');
  }
  let imageUrl = existing.imageUrl;
  if (imageFile) {
    const problem = validateImageFile(imageFile);
    if (problem) throw new Error(problem);
    imageUrl = await resizeImageToDataUrl(imageFile);
  } else if (shouldRemoveImage) {
    imageUrl = '';
  }
  const updated = {
    ...existing,
    type: fields.type,
    title: fields.title.trim(),
    description: fields.description.trim(),
    category: fields.category,
    location: fields.location.trim(),
    eventDate: fields.eventDate,
    imageUrl,
  };
  mock.saveItems(items.map((i) => (i.id === id ? updated : i)));
  return withMockAuthor(updated);
}

// ---------- resolve ----------
export async function markResolved(id, currentUserId) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('items')
      .update({ status: 'resolved' })
      .eq('id', id)
      .eq('user_id', currentUserId)
      .select(SELECT_WITH_AUTHOR)
      .single();
    if (error) {
      if (error.code === 'PGRST116') throw new Error('Post not found, or you are not allowed to change it.');
      throw new Error(toMessage(error));
    }
    return mapRow(data);
  }

  const items = mock.getItems();
  const existing = items.find((i) => i.id === id);
  if (!existing || existing.userId !== currentUserId) {
    throw new Error('Post not found, or you are not allowed to change it.');
  }
  const updated = { ...existing, status: 'resolved' };
  mock.saveItems(items.map((i) => (i.id === id ? updated : i)));
  return withMockAuthor(updated);
}

// ---------- delete ----------
export async function deleteItem(item, currentUserId) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('items')
      .delete()
      .eq('id', item.id)
      .eq('user_id', currentUserId)
      .select('id');
    if (error) throw new Error(toMessage(error));
    if (!data || data.length === 0) throw new Error('Post not found, or you are not allowed to delete it.');
    await removeImage(item.imagePath);
    return;
  }

  const items = mock.getItems();
  const existing = items.find((i) => i.id === item.id);
  if (!existing || existing.userId !== currentUserId) {
    throw new Error('Post not found, or you are not allowed to delete it.');
  }
  mock.saveItems(items.filter((i) => i.id !== item.id));
}

// ---------- realtime ----------
// Calls `callback()` whenever any post is added, changed or removed.
// Returns a function that stops listening.
export function subscribeToItems(callback) {
  if (isSupabaseConfigured) {
    const channel = supabase
      .channel(`items-feed-${makeId()}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'items' }, () => callback())
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }
  return mock.subscribeToItemChanges(callback);
}
