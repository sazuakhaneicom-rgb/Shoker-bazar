/**
 * Resolve relative `/images/...` or `/favicon.png` paths against `import.meta.env.BASE_URL`
 * so assets load properly locally (`/`), on GitHub Pages, and inside Blogger XML themes.
 */
export function assetUrl(path) {
  if (!path || typeof path !== 'string') return path;
  if (/^(https?:|data:|blob:|\/\/)/i.test(path)) return path;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return base ? `${base}/${clean}` : `/${clean}`;
}
