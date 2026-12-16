// Shared by HTML patterns, browser validation and API endpoints.
export const PHONE_PATTERN = String.raw`(?:[\x2b]?1[\x20\x2d]?)?(?:\((?:809|829|849)\)|(?:809|829|849))[\x20\x2d]?[0-9]{3}[\x20\x2d]?[0-9]{4}`;
const phoneRegex = new RegExp(`^(?:${PHONE_PATTERN})$`);
export function isValidPhone(value: string): boolean { return phoneRegex.test(value.trim()); }
export function normalizePhone(value: string): string {
  const digits = value.replace(/[^0-9]/g, "");
  return digits.length === 11 ? `+${digits}` : `+1${digits}`;
}
