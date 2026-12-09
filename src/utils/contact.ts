/**
 * Convert a New Zealand display phone number (e.g. "022 127 8354")
 * into an international tel: URI ("tel:+64221278354").
 */
export function toTelHref(phone: string | undefined): string {
  if (!phone) return 'tel:+64221278354';
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (cleaned.startsWith('+')) return `tel:${cleaned}`;
  if (cleaned.startsWith('0')) return `tel:+64${cleaned.slice(1)}`;
  return `tel:${cleaned}`;
}

/**
 * Build a clean Google Maps search URL for a physical street address.
 */
export function toMapsUrl(address: string | undefined): string {
  const query = address || 'Level 1, Consultancy House, 7 Bond Street, Dunedin 9016, New Zealand';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
