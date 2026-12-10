export function webUrl(value) {
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value.trim())) return null;

  try {
    const url = new URL(value.trim());
    return url.username || url.password ? null : url.href;
  } catch {
    return null;
  }
}

export function externalUrl(value, allowMail = false) {
  if (allowMail && typeof value === 'string' && /^mailto:[^\s]+$/i.test(value)) return value;
  return webUrl(value);
}

export function assetUrl(value, image = false) {
  if (typeof value !== 'string') return null;
  const path = value.trim();
  if (image && /^data:image\/(?:png|jpe?g|webp|avif|gif|svg\+xml);/i.test(path)) return path;
  if (/^\/(?!\/)[^\\\s]*$/.test(path) && !/%(?:2f|5c|00)/i.test(path)) return path;
  return webUrl(path);
}
