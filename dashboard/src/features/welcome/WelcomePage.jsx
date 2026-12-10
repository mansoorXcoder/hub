import React, { useEffect, useState } from 'react';
import { PlatformIcon } from '../../components/PlatformIcon';
import { profileConfig } from '../../data/profile';
import { getActiveSocials } from '../../data/social';
import { welcomeContent, welcomeImages, welcomeMessages } from '../../data/welcome';
import { webUrl } from '../../lib/webUrl';
import { MessageCarousel } from './MessageCarousel';
import { WelcomeControls } from './WelcomeControls';
import { imageDefaults, normalizePreferences, preferenceKey, readWelcomePreferences } from './preferences';
import { loadImage, saveImages } from './uploads';
import { useObjectUrl } from './useObjectUrl';
import './welcome.css';

const accounts = getActiveSocials()
  .filter(account => welcomeContent.dockAccounts.includes(account.id) && webUrl(account.profileUrl));

function activeImage(kind, id, customUrl) {
  const images = welcomeImages[kind];
  if (id === 'custom' && customUrl) return { src: customUrl, alt: 'Custom portrait' };
  return images.find(image => image.id === id) || images.find(image => image.id === imageDefaults[kind]);
}

function ImageLayer({ image, fallback, ...props }) {
  const [failed, setFailed] = useState(null);
  return <img {...props} alt={image.alt || ''} src={failed === image.src ? fallback.src : image.src}
    onError={() => setFailed(image.src)} />;
}

export function WelcomePage() {
  const [preferences, setPreferences] = useState(() => readWelcomePreferences({ getItem: key => window.localStorage.getItem(key) }, welcomeImages));
  const [uploads, setUploads] = useState({});
  const [preview, setPreview] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);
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
    <div className="hub-welcome" data-motion={preferences.animations ? 'on' : 'off'} style={{
      '--welcome-opacity': preferences.opacity + '%',
      '--welcome-blur': preferences.blur + 'px',
      '--welcome-brightness': preferences.brightness / 100,
      '--welcome-accent': preferences.accent,
      '--welcome-glow': preferences.glow + '%',
    }}>
      <picture className="welcome-wallpaper">
        {wallpaper.mobileSrc && <source media="(max-width: 640px)" srcSet={wallpaper.mobileSrc} />}
        <ImageLayer image={wallpaper} fallback={welcomeImages.wallpaper[0]} fetchPriority="high" />
      </picture>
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
        {accounts.length > 0 && <nav className="welcome-dock welcome-glass" aria-label="Social profiles">
          {accounts.map(account => <a key={account.id} href={webUrl(account.profileUrl)} target="_blank" rel="noopener noreferrer" title={account.platform} aria-label={account.platform}>
            <PlatformIcon name={account.id} className="welcome-dock-icon" color="currentColor" />
          </a>)}
        </nav>}
      </main>
    </div>
  );
}
