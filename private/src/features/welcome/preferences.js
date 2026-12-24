export const preferenceKey = 'hub_welcome_preferences_v1';

export const appearanceDefaults = Object.freeze({
  opacity: 58, blur: 18, brightness: 100, accent: '#ffcfab',
  glow: 42, animations: true, autoPlay: true, interval: 7,
  direction: 'horizontal', wallpaperType: 'image', video: 'custom',
});

export const imageDefaults = Object.freeze({ wallpaper: 'torii-sunset', portrait: 'station-portrait' });
export const controlRanges = Object.freeze({
  opacity: [22, 82], blur: [0, 32], brightness: [30, 125], glow: [0, 100], interval: [2, 20],
});

export function normalizePreferences(input, options) {
  const saved = input && typeof input === 'object' ? input : {};
  const next = { ...appearanceDefaults, ...imageDefaults };
  for (const [key, [min, max]] of Object.entries(controlRanges)) {
    if (typeof saved[key] === 'number' && Number.isFinite(saved[key])) {
      next[key] = Math.min(max, Math.max(min, Math.round(saved[key])));
    }
  }
  if (typeof saved.accent === 'string' && /^#[0-9a-f]{6}$/i.test(saved.accent)) next.accent = saved.accent;
  for (const key of ['animations', 'autoPlay']) {
    if (typeof saved[key] === 'boolean') next[key] = saved[key];
  }
  if (saved.direction === 'vertical') next.direction = 'vertical';
  if (saved.wallpaperType === 'video') next.wallpaperType = 'video';
  if (options.video?.some(item => item.id === saved.video)) next.video = saved.video;
  for (const kind of Object.keys(imageDefaults)) {
    if (saved[kind] === 'custom' || options[kind].some(image => image.id === saved[kind])) next[kind] = saved[kind];
  }
  return next;
}

export function readWelcomePreferences(storage, options) {
  try {
    return normalizePreferences(JSON.parse(storage.getItem(preferenceKey)), options);
  } catch {
    return normalizePreferences(null, options);
  }
}
