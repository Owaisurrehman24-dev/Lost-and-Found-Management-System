// Central place for app-wide settings. Values come from the .env file.

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const SUPABASE_URL = url || '';
export const SUPABASE_ANON_KEY = anonKey || '';

// When both values exist we talk to the real Supabase backend.
// Otherwise the app runs in DEMO MODE (data lives only in this browser).
export const isSupabaseConfigured = Boolean(url && anonKey);

// Social login buttons are only enabled when explicitly turned on AND Supabase is configured.
export const ENABLE_OAUTH =
  import.meta.env.VITE_ENABLE_OAUTH === 'true' && isSupabaseConfigured;

// Open decision in the architecture document: can visitors browse without logging in?
export const PUBLIC_BROWSING = import.meta.env.VITE_PUBLIC_BROWSING !== 'false';

// Open decision: the safe contact method. Keep false until a policy is approved.
export const CONTACT_POLICY_APPROVED = false;

export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || '';

// Supabase Storage bucket for item photos
export const STORAGE_BUCKET = 'item-images';

// Open decision: image limits. Change them here once confirmed.
export const MAX_IMAGE_MB = 5;
export const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg'];

// How many items are loaded at once (the "Load more" button adds this many)
export const PAGE_SIZE = 9;

export const CATEGORIES = [
  'Bags & Backpacks',
  'Keys',
  'Electronics',
  'Wallets & Cards',
  'Clothing & Accessories',
  'Eyewear',
  'Documents',
  'Pets',
  'Other',
];

export const ITEM_LIMITS = {
  titleMin: 3,
  titleMax: 80,
  locationMin: 2,
  locationMax: 120,
  descriptionMax: 1000,
};
