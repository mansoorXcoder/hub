import React, { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Menu, Moon, SlidersHorizontal, Sun, X } from 'lucide-react';
import { ThemeControls } from '../../components/ThemeControls';
import { PageLinks } from '../../components/HubNavigation';
import { useTheme } from '../../context/ThemeContext';
import { welcomeImages } from '../../data/welcome';
import { appearanceDefaults, controlRanges, imageDefaults } from './preferences';
import { WallpaperControls } from './WallpaperControls';

const accents = ['#57ddd7', '#69a9ff', '#bd9aff', '#f5a4bc', '#a3cf8b', '#e9c481'];
const controlFields = [
  ['opacity', 'Glass transparency', '%'], ['blur', 'Glass blur', ' px'],
  ['brightness', 'Wallpaper brightness', '%'], ['glow', 'Glow intensity', '%'],
  ['interval', 'Scroll speed · seconds per message', ' sec'],
];

function CustomizationControls({ preferences, update, changeType }) {
  return <div className="welcome-customization">
    <label className="welcome-setting-row">Wallpaper type
      <select value={preferences.wallpaperType} onChange={event => changeType(event.target.value)}>
        <option value="image">Image</option><option value="video">Video</option>
      </select>
    </label>
    <label className="welcome-setting-row">Message direction
      <select value={preferences.direction} onChange={event => update({ direction: event.target.value })}>
        <option value="horizontal">Left to right</option><option value="vertical">Top to bottom</option>
      </select>
    </label>
    {controlFields.map(([key, label, units]) => <label className="welcome-range" key={key}>
      <span>{label}<output>{(key === 'opacity' ? 100 - preferences[key] : preferences[key]) + units}</output></span>
      <input type="range" min={key === 'opacity' ? 100 - controlRanges[key][1] : controlRanges[key][0]}
        max={key === 'opacity' ? 100 - controlRanges[key][0] : controlRanges[key][1]}
        value={key === 'opacity' ? 100 - preferences[key] : preferences[key]}
        onChange={event => update({ [key]: key === 'opacity' ? 100 - Number(event.target.value) : Number(event.target.value) })} />
    </label>)}
    <label className="welcome-setting-row">Accent colour <input type="color" value={preferences.accent} onChange={event => update({ accent: event.target.value })} /></label>
    <div className="welcome-swatches" role="group" aria-label="Accent presets">
      {accents.map(accent => <button key={accent} type="button" style={{ backgroundColor: accent }} title={accent} aria-label={`Accent ${accent}`} aria-pressed={preferences.accent === accent} onClick={() => update({ accent })} />)}
    </div>
    <label className="welcome-setting-row">Enable animations <input type="checkbox" checked={preferences.animations} onChange={event => update({ animations: event.target.checked })} /></label>
    <label className="welcome-setting-row">Auto-scroll messages <input type="checkbox" checked={preferences.autoPlay} onChange={event => update({ autoPlay: event.target.checked })} /></label>
    <button className="welcome-action" type="button" onClick={() => update({ ...appearanceDefaults, ...imageDefaults })}>Reset appearance</button>
  </div>;
}

export function WelcomeControls({ preferences, update, uploads, apply, onPreview, onPanelOpen }) {
  const { mode } = useTheme();
  const [panel, setPanel] = useState('');
  const header = useRef(null);
  const popup = useRef(null);
  const settings = useRef(null);
  const menu = useRef(null);
  const expanded = Boolean(panel && panel !== 'menu');

  function changeType(wallpaperType) {
    if (wallpaperType === 'video' && preferences.video === 'custom' && !uploads.video) {
      if (!welcomeImages.video.length) return setPanel('video');
      return update({ wallpaperType, video: welcomeImages.video[0].id });
    }
    update({ wallpaperType });
  }

  function close(restore = true) {
    setPanel('');
    if (restore) (panel === 'menu' ? menu : settings).current?.focus();
  }

  useEffect(() => { onPanelOpen(Boolean(panel)); }, [panel, onPanelOpen]);

  useEffect(() => {
    if (!panel) return undefined;
    popup.current?.focus({ preventScroll: true });
    const onPointer = event => {
      if (!header.current?.contains(event.target)) setPanel('');
    };
    const onKey = event => {
      if (event.key === 'Escape') {
        close();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [panel]);

  const panels = {
    menu: ['Pages', Menu],
    theme: ['Appearance', mode === 'dark' ? Moon : Sun],
    images: ['Wallpaper and portrait', ImageIcon],
    video: ['Video wallpaper', ImageIcon],
    customize: ['Customize appearance', SlidersHorizontal],
  };

  function control(id) {
    const [label, Icon] = panels[id];
    const toggle = id === 'customize';
    const active = toggle ? expanded : panel === id || (id === 'images' && panel === 'video');
    const hidden = !expanded && (id === 'theme' || id === 'images');
    return <button type="button" className="welcome-circle" key={id} ref={toggle ? settings : id === 'menu' ? menu : null}
      aria-hidden={hidden} tabIndex={hidden ? -1 : 0} aria-label={label} title={label} aria-expanded={active} aria-controls={active ? 'welcome-control-panel' : undefined} onClick={() => {
      if (active) close();
      else setPanel(id);
    }}><Icon size={19} aria-hidden="true" /></button>;
  }

  return (
    <header className="welcome-header" ref={header}>
      <div className="welcome-nav-bar welcome-glass">
        <div className="welcome-menu-button">{control('menu')}</div>
        <nav className="welcome-desktop-nav" aria-label="Main navigation"><PageLinks page="home" homeIcon /></nav>
        <div className="welcome-controls" aria-label="Homepage controls">{['theme', 'images', 'customize'].map(control)}</div>
      </div>
      {panel && <section className={`welcome-popover welcome-glass welcome-popover-${panel}`} id="welcome-control-panel" role="dialog" aria-labelledby="welcome-panel-title" ref={popup} tabIndex={-1}>
        <div className="welcome-popover-heading">
          <h2 id="welcome-panel-title">{panels[panel][0]}</h2>
          <button className="welcome-circle" type="button" onClick={() => close()} aria-label="Close panel"><X size={17} /></button>
        </div>
        {panel === 'menu' && <nav className="welcome-menu" aria-label="Pages">
          <PageLinks page="home" onNavigate={() => close(false)} />
        </nav>}
        {panel === 'theme' && <ThemeControls />}
        {(panel === 'images' || panel === 'video') && <WallpaperControls startVideo={panel === 'video'} preferences={preferences} uploads={uploads} apply={apply} onPreview={onPreview} onApply={() => close()} />}
        {panel === 'customize' && <CustomizationControls changeType={changeType} preferences={preferences} update={update} />}
      </section>}
    </header>
  );
}
