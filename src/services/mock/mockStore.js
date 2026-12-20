// DEMO MODE ONLY.
// A tiny fake "backend" that keeps users, posts and the login session in the browser's
// localStorage. NOTHING here is sent to Supabase, and anyone with access to this browser
// can read it. Passwords are stored as plain text here ONLY because this is a throwaway demo.
// Real accounts are handled by Supabase Auth, which never exposes passwords.

import { rememberMeStorage } from '../../utils/sessionStorageAdapter';
import { makeId } from '../../utils/id';

const USERS_KEY = 'laf_mock_users';
const ITEMS_KEY = 'laf_mock_items';
const SESSION_KEY = 'laf_mock_session';

export const DEMO_ACCOUNT = { email: 'noor@example.com', password: 'Demo@1234' };

const SEED_USERS = [
  { id: 'user-noor', email: 'noor@example.com', password: 'Demo@1234', fullName: 'Noor ul Eman' },
  { id: 'user-ali', email: 'ali@example.com', password: 'Demo@1234', fullName: 'Ali Raza' },
];

const SEED_ITEMS = [
  {
    id: 'seed-1', userId: 'user-noor', type: 'lost', title: 'Black Backpack',
    description: 'A black backpack with white stripes, lost near the library.',
    category: 'Bags & Backpacks', location: 'Library', eventDate: '2026-10-21',
    imageUrl: '', imagePath: '', status: 'active', createdAt: '2026-10-21T09:00:00.000Z',
  },
  {
    id: 'seed-2', userId: 'user-noor', type: 'found', title: 'Keys with Keychain',
    description: 'Set of three keys on a blue keychain, found near the main gate.',
    category: 'Keys', location: 'Main Gate', eventDate: '2026-10-20',
    imageUrl: '', imagePath: '', status: 'active', createdAt: '2026-10-20T10:30:00.000Z',
  },
  {
    id: 'seed-3', userId: 'user-ali', type: 'found', title: 'Sunglasses',
    description: 'Brown wooden-frame sunglasses left on a table.',
    category: 'Eyewear', location: 'Cafeteria', eventDate: '2026-10-19',
    imageUrl: '', imagePath: '', status: 'active', createdAt: '2026-10-19T12:15:00.000Z',
  },
  {
    id: 'seed-4', userId: 'user-ali', type: 'found', title: 'iPhone 14',
    description: 'Black iPhone 14 with a clear case, handed to the front desk.',
    category: 'Electronics', location: 'Admin Block', eventDate: '2026-10-18',
    imageUrl: '', imagePath: '', status: 'active', createdAt: '2026-10-18T08:45:00.000Z',
  },
  {
    id: 'seed-5', userId: 'user-ali', type: 'lost', title: 'Blue Water Bottle',
    description: 'Dark blue steel bottle with a dent on the bottom.',
    category: 'Other', location: 'Sports Ground', eventDate: '2026-10-17',
    imageUrl: '', imagePath: '', status: 'active', createdAt: '2026-10-17T15:00:00.000Z',
  },
  {
    id: 'seed-6', userId: 'user-noor', type: 'found', title: 'Student ID Card',
    description: 'Student ID card found on the bench outside Block C.',
    category: 'Wallets & Cards', location: 'Block C', eventDate: '2026-10-15',
    imageUrl: '', imagePath: '', status: 'active', createdAt: '2026-10-15T11:20:00.000Z',
  },
];

function read(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error('Browser storage is full. Delete some posts or use a smaller photo.');
  }
}

// ---------- users ----------
export function getUsers() {
  let users = read(USERS_KEY);
  if (!users) {
    users = SEED_USERS;
    write(USERS_KEY, users);
  }
  return users;
}

export function saveUsers(users) {
  write(USERS_KEY, users);
}

// ---------- items ----------
export function getItems() {
  let items = read(ITEMS_KEY);
  if (!items) {
    items = SEED_ITEMS;
    write(ITEMS_KEY, items);
  }
  return items;
}

const itemListeners = new Set();

export function saveItems(items) {
  write(ITEMS_KEY, items);
  itemListeners.forEach((callback) => callback());
}

// "Realtime" for demo mode: notifies this tab immediately and other tabs via the storage event.
export function subscribeToItemChanges(callback) {
  itemListeners.add(callback);
  const onStorage = (event) => {
    if (event.key === ITEMS_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    itemListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

// ---------- session ----------
export function getSessionUserId() {
  return rememberMeStorage.getItem(SESSION_KEY);
}

export function setSessionUserId(userId) {
  rememberMeStorage.setItem(SESSION_KEY, userId);
}

export function clearSession() {
  rememberMeStorage.removeItem(SESSION_KEY);
}

const authListeners = new Set();

export function subscribeToAuth(callback) {
  authListeners.add(callback);
  return () => authListeners.delete(callback);
}

export function notifyAuth(user) {
  authListeners.forEach((callback) => callback(user));
}

export { makeId };
