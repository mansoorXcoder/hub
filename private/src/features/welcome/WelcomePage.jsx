import React, { useEffect, useRef, useState } from 'react';
import { profileConfig } from '../../data/profile';
import { introductions } from '../../data/introductions';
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

function useMotion(enabled) {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const motion = () => setReduced(media.matches);
    const visibility = () => setVisible(!document.hidden);
    media.addEventListener('change', motion);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  return { motion: enabled && !reduced, visible };
}

function VideoWallpaper({ src, visible }) {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = player.current;
    if (visible) video.play().catch(() => setPlaying(false));
    return () => video.pause();
  }, [visible]);
  return <video ref={player} src={src} aria-hidden="true" muted playsInline loop
    onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)} hidden={!playing} />;
}

function Introduction() {
  const lines = [introductions.at(-1), ...introductions.slice(0, -1)].map(line => <p key={line}>{line}</p>);
  return <div className="welcome-intro">
    <div className="welcome-lines">
      <div>{lines}</div>
      <div aria-hidden="true">{lines}</div>
    </div>
  </div>;
}

export function WelcomePage() {
  const { preferences, update, uploads, apply, setPreview, wallpaper, portrait, video, style } = useAppearance({ home: true });
  const [panelOpen, setPanelOpen] = useState(false);
  const surface = useRef(null);
  const scenery = useRef(null);
  const { motion, visible } = useMotion(preferences.animations);
  useWallpaperDepth(surface, scenery, motion && !video && !panelOpen);

  return (
    <div className="hub-welcome" ref={surface} data-motion={motion ? 'on' : 'off'} style={style}>
      <div className="welcome-wallpaper" ref={scenery}>
        <ImageLayer image={wallpaper} fallback={welcomeImages.wallpaper[0]} wallpaper alt="" fetchpriority="high" />
        {motion && video && <VideoWallpaper key={video} src={video} visible={visible} />}
      </div>
      <a className="welcome-skip" href="#welcome-main">Skip to content</a>
      <WelcomeControls preferences={preferences} update={update} uploads={uploads} apply={apply} onPreview={setPreview} onPanelOpen={setPanelOpen} />
      <main id="welcome-main" className="welcome-main" tabIndex={-1} data-home-main>
        <div className="scene-copy">
          <h1>{welcomeContent.signature || profileConfig.name}</h1>
          <Introduction />
        </div>
        <div className="welcome-portrait">
          <ImageLayer image={portrait} fallback={welcomeImages.portrait[0]} fetchpriority="high" />
          <span>{profileConfig.handle}</span>
        </div>
        <MessageCarousel messages={welcomeMessages} interval={preferences.interval} direction={preferences.direction}
          playing={preferences.autoPlay && motion && visible && !panelOpen} />
      </main>
    </div>
  );
}
