import type { BirthdayData } from '../types/birthday';

const text = new TextEncoder();
export const LOCK_MARKER = 'wishmaker:sealed:v1';

export function lockError(password: string, hint: string) {
  if (password.trim().length < 8) return 'Choose at least 8 characters. A unique phrase works best.';
  if (hint.normalize().toLowerCase().includes(password.trim().normalize().toLowerCase()))
    return 'Keep the password out of the public hint.';
  return '';
}

function encode(bytes: Uint8Array) {
  let result = '';
  for (let offset = 0; offset < bytes.length; offset += 24576)
    result += btoa(String.fromCharCode(...bytes.subarray(offset, offset + 24576)));
  return result;
}

function decode(value: string) {
  const raw = atob(value);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes;
}

async function derive(password: string, salt: Uint8Array<ArrayBuffer>) {
  const material = await crypto.subtle.importKey('raw', text.encode(password.normalize()), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 },
    material, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
  );
}

function context(slug: string, theme: string, hint: string) {
  return text.encode(JSON.stringify([LOCK_MARKER, slug, theme, hint]));
}

// Use the existing text column for the envelope. Never spread gift fields into a sealed row.
export async function sealGift(data: BirthdayData, password: string, publicHint: string) {
  const hint = publicHint.trim().slice(0, 140);
  const problem = lockError(password, hint);
  if (problem) throw new Error(problem);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await derive(password, salt);
  const sealed = await crypto.subtle.encrypt({
    name: 'AES-GCM', iv, additionalData: context(data.slug, data.theme, hint)
  }, key, text.encode(JSON.stringify(data)));
  return {
    slug: data.slug, theme: data.theme, event_type: 'birthday', name: 'Private',
    sender_name: 'Private', birthday_date: '2000-01-01', intro: LOCK_MARKER,
    message: [encode(salt), encode(iv), encode(new Uint8Array(sealed))].join('.'),
    letter: hint, photos: [], memories: [], music: ''
  };
}

export async function openGift(row: Pick<ReturnTypeRow, 'slug'|'theme'|'letter'|'message'>, password: string): Promise<BirthdayData> {
  const parts = row.message.split('.');
  if (parts.length !== 3) throw new Error('Invalid envelope');
  const [salt, iv, payload] = parts.map(decode);
  const key = await derive(password, salt);
  const bytes = await crypto.subtle.decrypt({
    name: 'AES-GCM', iv, additionalData: context(row.slug, row.theme, row.letter)
  }, key, payload);
  const data = JSON.parse(new TextDecoder().decode(bytes));
  if (data.slug !== row.slug || data.theme !== row.theme) throw new Error('Invalid gift');
  return data;
}
type ReturnTypeRow = Awaited<ReturnType<typeof sealGift>>;
