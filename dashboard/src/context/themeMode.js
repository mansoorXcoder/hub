export function resolveThemeMode(preference, prefersDark) {
  return preference === 'system' ? (prefersDark ? 'dark' : 'light') : preference;
}
