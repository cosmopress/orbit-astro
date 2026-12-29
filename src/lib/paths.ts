export function sitePath(path: string) {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
}

export function mediaPath(value: string) {
  const path = value.trim();
  if (/^\/(?![\/\\])/.test(path)) return sitePath(path);
  return /^https:\/\/[^/]/i.test(path) ? path : undefined;
}
