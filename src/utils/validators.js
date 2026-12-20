import { ITEM_LIMITS, ACCEPTED_IMAGE_TYPES, MAX_IMAGE_MB, CATEGORIES } from './config';
import { todayISO } from './format';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(email) {
  const value = (email || '').trim();
  if (!value) return 'Email address is required.';
  if (!EMAIL_PATTERN.test(value)) return 'Please enter a valid email address.';
  return '';
}

export function validatePassword(password) {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return 'Password must include at least one letter and one number.';
  }
  return '';
}

export function validateFullName(name) {
  const value = (name || '').trim();
  if (!value) return 'Full name is required.';
  if (value.length < 2) return 'Full name must be at least 2 characters.';
  if (value.length > 60) return 'Full name must be 60 characters or fewer.';
  return '';
}

// Each validate*Form function returns an object like { email: "message" }.
// An empty object means the form is valid.

export function validateLoginForm({ email, password }) {
  const errors = {};
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  if (!password) errors.password = 'Password is required.';
  return errors;
}

export function validateRegisterForm({ fullName, email, password, acceptedTerms }) {
  const errors = {};
  const nameError = validateFullName(fullName);
  if (nameError) errors.fullName = nameError;
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  const passwordError = validatePassword(password);
  if (passwordError) errors.password = passwordError;
  if (!acceptedTerms) errors.acceptedTerms = 'You must agree to the Terms & Conditions.';
  return errors;
}

export function validateImageFile(file) {
  if (!file) return '';
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) return 'Only PNG or JPG images are allowed.';
  if (file.size > MAX_IMAGE_MB * 1024 * 1024) return `Image must be smaller than ${MAX_IMAGE_MB} MB.`;
  return '';
}

export function validatePostForm({ title, category, location, description, eventDate }) {
  const errors = {};
  const t = (title || '').trim();
  if (!t) errors.title = 'Item title is required.';
  else if (t.length < ITEM_LIMITS.titleMin) errors.title = `Title must be at least ${ITEM_LIMITS.titleMin} characters.`;
  else if (t.length > ITEM_LIMITS.titleMax) errors.title = `Title must be ${ITEM_LIMITS.titleMax} characters or fewer.`;

  if (!category) errors.category = 'Please select a category.';
  else if (!CATEGORIES.includes(category)) errors.category = 'Please choose a valid category.';

  const l = (location || '').trim();
  if (!l) errors.location = 'Location is required.';
  else if (l.length < ITEM_LIMITS.locationMin) errors.location = 'Please enter a more specific location.';
  else if (l.length > ITEM_LIMITS.locationMax) errors.location = `Location must be ${ITEM_LIMITS.locationMax} characters or fewer.`;

  if ((description || '').length > ITEM_LIMITS.descriptionMax) {
    errors.description = `Description must be ${ITEM_LIMITS.descriptionMax} characters or fewer.`;
  }

  if (!eventDate) errors.eventDate = 'Please choose a date.';
  else if (eventDate > todayISO()) errors.eventDate = 'The date cannot be in the future.';

  return errors;
}
