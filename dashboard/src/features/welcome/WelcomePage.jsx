import React, { useEffect, useRef, useState } from 'react';
import { profileConfig } from '../../data/profile';
import { welcomeContent, welcomeImages, welcomeMessages } from '../../data/welcome';
import { MessageCarousel } from './MessageCarousel';
import { WelcomeControls } from './WelcomeControls';
import { imageDefaults, normalizePreferences, preferenceKey, readWelcomePreferences } from './preferences';
import { loadImage, saveImages } from './uploads';
import { useObjectUrl } from './useObjectUrl';
import { useWallpaperDepth } from './useWallpaperDepth';
import './welcome.css';

function activeImage(kind, id, customUrl) {
  const images = welcomeImages[kind];
  if (id === 'custom' && customUrl) return { src: customUrl, alt: 'Custom portrait' };
  return images.find(image => image.id === id) || images.find(image => image.id === imageDefaults[kind]);
}

function ImageLayer({ image, fallback, wallpaper = false, ...props }) {
  const [failed, setFailed] = useState(null);
  const useFallback = failed === image.src;
  const source = useFallback ? fallback : image;
  const img = <img alt={image.alt || ''} {...props} src={source.src} onError={() => setFailed(image.src)} />;
  if (!wallpaper) return img;

  return <picture>
    {!useFallback && source.mobileSrc && <source media="(max-width: 640px)" srcSet={source.mobileSrc} />}
    {img}
  </picture>;
}

export function WelcomePage() {
  const [preferences, setPreferences] = useState(() => readWelcomePreferences({ getItem: key => window.localStorage.getItem(key) }, welcomeImages));
  const [uploads, setUploads] = useState({});
  const [preview, setPreview] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const surface = useRef(null);
  const scenery = useRef(null);
  useWallpaperDepth(surface, scenery, preferences.animations && !panelOpen);
  const wallpaperUrl = useObjectUrl(preview?.wallpaper.blob || uploads.wallpaper);
  const portraitUrl = useObjectUrl(preview?.portrait.blob || uploads.portrait);

  useEffect(() => {
    const kinds = Object.keys(imageDefaults);
    let active = true;
    for (const kind of kinds) {
      loadImage(kind).then(blob => {
        if (active && blob instanceof Blob) setUploads(previous => ({ [kind]: blob, ...previous }));
      }).catch(() => {});
    }
    return () => { active = false; };
  }, []);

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

  async function apply(draft) {
    const pending = Object.entries(draft).filter(([, image]) => image.id === 'custom' && image.blob);
    if (pending.length) {
      const entries = pending.map(([kind, image]) => [kind, image.blob]);
      await saveImages(entries);
      setUploads(previous => ({ ...previous, ...Object.fromEntries(entries) }));
    }
    update(Object.fromEntries(Object.entries(draft).map(([kind, image]) => [kind, image.id])));
  }

  const wallpaper = activeImage('wallpaper', preview?.wallpaper.id || preferences.wallpaper, wallpaperUrl);
  const portrait = activeImage('portrait', preview?.portrait.id || preferences.portrait, portraitUrl);

  return (
    <div className="hub-welcome" ref={surface} data-motion={preferences.animations ? 'on' : 'off'} style={{
      '--welcome-opacity': preferences.opacity + '%',
      '--welcome-blur': preferences.blur + 'px',
      '--welcome-brightness': preferences.brightness / 100,
      '--welcome-accent': preferences.accent,
      '--welcome-glow': preferences.glow + '%',
    }}>
      <div className="welcome-wallpaper" ref={scenery}>
        <ImageLayer image={wallpaper} fallback={welcomeImages.wallpaper[0]} wallpaper alt="" fetchPriority="high" />
      </div>
      <a className="welcome-skip" href="#welcome-main">Skip to content</a>
      <WelcomeControls preferences={preferences} update={update} uploads={uploads} apply={apply} onPreview={setPreview} onPanelOpen={setPanelOpen} />
      <main id="welcome-main" className="welcome-main" tabIndex={-1} data-home-main>
        <div className="welcome-frame">
          <div className="welcome-portrait">
            <ImageLayer image={portrait} fallback={welcomeImages.portrait[0]} fetchPriority="high" />
            <h1 aria-label={profileConfig.name}>{welcomeContent.signature || profileConfig.shortName}</h1>
          </div>
          <MessageCarousel messages={welcomeMessages} interval={preferences.interval} playing={preferences.autoPlay} setPlaying={autoPlay => update({ autoPlay })} panelOpen={panelOpen} />
        </div>
      </main>
    </div>
  );
}
