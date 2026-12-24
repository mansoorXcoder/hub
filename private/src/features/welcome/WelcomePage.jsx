import { ContactLinks } from '../../components/ContactLinks';
import React, { useRef, useState } from 'react';
import { profileConfig } from '../../data/profile';
import { welcomeContent, welcomeImages, welcomeMessages } from '../../data/welcome';
import { MessageCarousel } from './MessageCarousel';
import { WelcomeControls } from './WelcomeControls';
import { useAppearance } from './useAppearance';
import { useWallpaperDepth } from './useWallpaperDepth';
import './welcome.css';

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
  const { preferences, update, uploads, apply, setPreview, wallpaper, portrait, style } = useAppearance();
  const [panelOpen, setPanelOpen] = useState(false);
  const surface = useRef(null);
  const scenery = useRef(null);
  useWallpaperDepth(surface, scenery, preferences.animations && !panelOpen);

  return (
    <div className="hub-welcome" ref={surface} data-motion={preferences.animations ? 'on' : 'off'} style={style}>
      <div className="welcome-wallpaper" ref={scenery}>
        <ImageLayer image={wallpaper} fallback={welcomeImages.wallpaper[0]} wallpaper alt="" fetchPriority="high" />
      </div>
      <a className="welcome-skip" href="#welcome-main">Skip to content</a>
      <WelcomeControls preferences={preferences} update={update} uploads={uploads} apply={apply} onPreview={setPreview} onPanelOpen={setPanelOpen} />
      <main id="welcome-main" className="welcome-main" tabIndex={-1} data-home-main>
        <div className="welcome-frame">
          <div className="scene-copy">
            <div className="scene-label">✦　 Personal digital hub</div>
            <h1 aria-label={profileConfig.name}>{welcomeContent.signature || profileConfig.shortName}</h1>
            <p>{profileConfig.tagline}</p>
            <ContactLinks dock />
          </div>
          <div className="welcome-portrait">
            <ImageLayer image={portrait} fallback={welcomeImages.portrait[0]} fetchPriority="high" />
            <span>{profileConfig.handle}</span>
          </div>
        </div>
        <div className="scene-footer">
          <div className="scene-picker welcome-glass" role="group" aria-label="Quick wallpaper selection">
            <strong>Scenery</strong>
            <div>{welcomeImages.wallpaper.map(image =>
              <button key={image.id} title={image.label} aria-label={image.label}
                aria-pressed={preferences.wallpaper === image.id}
                onClick={() => update({ wallpaper: image.id })}>
                <img src={image.mobileSrc || image.src} alt="" loading="lazy" />
              </button>)}</div>
          </div>
          <MessageCarousel messages={welcomeMessages} interval={preferences.interval} playing={preferences.autoPlay} setPlaying={autoPlay => update({ autoPlay })} panelOpen={panelOpen} />
        </div>
      </main>
    </div>
  );
}
