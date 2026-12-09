const rawBase = import.meta.env.BASE_URL || '/';
const normalizedBase = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

/**
 * Prefix an internal path with Astro's configured BASE_URL so the site works
 * identically at root ("/") on caringhearts.co.nz / Netlify and under a subpath
 * ("/caringhearts-test/") on GitHub Pages project previews.
 */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${clean}` || '/';
}
