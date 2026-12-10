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
