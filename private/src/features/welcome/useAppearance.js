import { useEffect, useState } from 'react';
import { welcomeImages } from '../../data/welcome';
import { imageDefaults, normalizePreferences, preferenceKey, readWelcomePreferences } from './preferences';
import { loadImage, saveImages } from './uploads';
import { useObjectUrl } from './useObjectUrl';

function activeImage(kind, id, customUrl) {
  const images = welcomeImages[kind];
  if (id === 'custom' && customUrl) return { src: customUrl, alt: 'Custom portrait' };
  return images.find(image => image.id === id) || images.find(image => image.id === imageDefaults[kind]);
}

export function useAppearance({ home = false } = {}) {
  const [preferences, setPreferences] = useState(() => readWelcomePreferences({ getItem: key => window.localStorage.getItem(key) }, welcomeImages));
  const [uploads, setUploads] = useState({});
  const [preview, setPreview] = useState(null);
  const wallpaperUrl = useObjectUrl(preview?.wallpaper.blob || uploads.wallpaper);
  const portraitUrl = useObjectUrl(preview?.portrait.blob || uploads.portrait);

  const videoUrl = useObjectUrl(preview?.video.blob || uploads.video);
  const type = preview?.wallpaperType ?? preferences.wallpaperType;
  const videoId = preview?.video.id ?? preferences.video;
  const video = videoId === 'custom' ? videoUrl : welcomeImages.video.find(item => item.id === videoId)?.src;

  useEffect(() => {
    const kinds = home ? ['wallpaper', 'portrait', 'video'] : ['wallpaper'];
    let active = true;
    for (const kind of kinds) {
      loadImage(kind).then(blob => {
        if (active && blob instanceof Blob) setUploads(previous => ({ [kind]: blob, ...previous }));
      }).catch(() => {});
    }
    return () => { active = false; };
  }, [home]);

  useEffect(() => {
    try {
      localStorage.setItem(preferenceKey, JSON.stringify(preferences));
    } catch {
      // Keep the appearance usable when persistent browser storage is unavailable.
    }
  }, [preferences]);

  function update(values) {
    setPreferences(previous => normalizePreferences({ ...previous, ...values }, welcomeImages));
  }

  async function apply({ wallpaperType, ...draft }) {
    const pending = Object.entries(draft).filter(([, image]) => image.id === 'custom' && image.blob);
    if (pending.length) {
      const entries = pending.map(([kind, image]) => [kind, image.blob]);
      await saveImages(entries);
      setUploads(previous => ({ ...previous, ...Object.fromEntries(entries) }));
    }
    update({ wallpaperType, ...Object.fromEntries(Object.entries(draft).map(([kind, image]) => [kind, image.id])) });
  }

  const wallpaper = activeImage('wallpaper', preview?.wallpaper.id || preferences.wallpaper, wallpaperUrl);
  const portrait = activeImage('portrait', preview?.portrait.id || preferences.portrait, portraitUrl);

  return {
    preferences, update, uploads, apply, setPreview, wallpaper, portrait,
    video: home && type === 'video' ? video : '',
    style: {
      '--welcome-opacity': preferences.opacity + '%',
      '--welcome-blur': preferences.blur + 'px',
      '--welcome-brightness': preferences.brightness / 100,
      '--welcome-accent': preferences.accent,
      '--welcome-glow': preferences.glow + '%',
    },
  };
}
