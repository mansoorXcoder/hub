import React, { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Menu, Monitor, Moon, SlidersHorizontal, Sun, X } from 'lucide-react';
import { PageLinks } from '../../components/HubNavigation';
import { useTheme } from '../../context/ThemeContext';
import { siteContent } from '../../data/site';
import { welcomeImages } from '../../data/welcome';
import { appearanceDefaults, controlRanges, imageDefaults } from './preferences';
import { prepareImage } from './uploads';
import { useObjectUrl } from './useObjectUrl';

const themes = [['light', 'Light', Sun], ['dark', 'Dark', Moon], ['system', 'System', Monitor]];
const accents = ['#57ddd7', '#69a9ff', '#bd9aff', '#f5a4bc', '#a3cf8b', '#e9c481'];
const controlFields = [
  ['opacity', 'Glass transparency', '%'], ['blur', 'Background blur', ' px'],
  ['brightness', 'Background brightness', '%'], ['glow', 'Glow intensity', '%'],
  ['interval', 'Message auto-scroll', ' sec'],
];

function ThemeControls() {
  const { modePreference, setMode } = useTheme();
  return <fieldset className="welcome-theme-options">
    <legend className="sr-only">Colour theme</legend>
    {themes.map(([id, label, Icon]) => <label key={id}>
      <input type="radio" name="welcome-theme" checked={id === modePreference} onChange={() => setMode(id)} />
      <span><Icon size={18} aria-hidden="true" />{label}</span>
    </label>)}
  </fieldset>;
}

function CustomizationControls({ preferences, update }) {
  return <div className="welcome-customization">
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
    <button className="welcome-action" type="button" onClick={() => update(appearanceDefaults)}>Reset appearance</button>
  </div>;
}

function WallpaperControls({ preferences, uploads, apply, onPreview, onApply }) {
  const [kind, setKind] = useState('wallpaper');
  const [draft, setDraft] = useState(() => ({
    wallpaper: { id: preferences.wallpaper }, portrait: { id: preferences.portrait },
  }));
  useEffect(() => { onPreview(draft); }, [draft, onPreview]);
  useEffect(() => () => onPreview(null), [onPreview]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const selected = draft[kind];
  const options = welcomeImages[kind];
  const customBlob = selected.blob || uploads[kind];
  const customUrl = useObjectUrl(customBlob);
  const preview = selected.id === 'custom' && customUrl ? customUrl
    : (options.find(image => image.id === selected.id) || options[0]).src;

  function choose(value) {
    setError('');
    setDraft(previous => ({ ...previous, [kind]: value }));
  }

  async function upload(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const blob = await prepareImage(file, kind);
      choose({ id: 'custom', blob });
    } catch (reason) {
      setError(reason.message || 'This image could not be opened.');
    } finally {
      setBusy(false);
    }
  }

  async function commit() {
    setBusy(true);
    setError('');
    try {
      await apply(draft);
      onApply();
    } catch {
      setError('The image could not be saved on this device.');
    } finally {
      setBusy(false);
    }
  }

  const label = kind === 'wallpaper' ? 'wallpaper' : 'portrait';
  return <div className="welcome-image-settings">
    <div className="welcome-image-tabs" role="group" aria-label="Image to customize">
      <button type="button" disabled={busy} aria-pressed={kind === 'wallpaper'} onClick={() => { setKind('wallpaper'); setError(''); }}>Background</button>
      <button type="button" disabled={busy} aria-pressed={kind === 'portrait'} onClick={() => { setKind('portrait'); setError(''); }}>Portrait</button>
    </div>
    <img className="welcome-image-preview" src={preview} alt={`Preview of selected ${label}`} />
    <div className="welcome-image-options" role="group" aria-label={`Available ${label} images`}>
      {options.map(image => <button type="button" key={image.id} disabled={busy} aria-pressed={selected.id === image.id} onClick={() => choose({ id: image.id })}>
        <img src={image.src} alt="" loading="lazy" /><span>{image.label}</span>
      </button>)}
      {customUrl && <button type="button" disabled={busy} aria-pressed={selected.id === 'custom'} onClick={() => choose({ id: 'custom', blob: selected.blob })}>
        <img src={customUrl} alt="" /><span>My upload</span>
      </button>}
    </div>
    <label className="welcome-file-label">Upload a custom {label}
      <input type="file" accept="image/png,image/jpeg,image/webp,image/avif,image/gif" disabled={busy} onChange={upload} />
    </label>
    {error && <p className="welcome-control-error" role="alert">{error}</p>}
    <div className="welcome-panel-actions">
      <button className="welcome-action welcome-action-primary" type="button" disabled={busy} onClick={commit}>Apply images</button>
      <button className="welcome-action" type="button" disabled={busy} onClick={() => { setError(''); setDraft({
        wallpaper: { id: imageDefaults.wallpaper }, portrait: { id: imageDefaults.portrait },
      }); }}>Default images</button>
    </div>
  </div>;
}

export function WelcomeControls({ preferences, update, uploads, apply, onPreview, onPanelOpen }) {
  const { mode } = useTheme();
  const [panel, setPanel] = useState('');
  const header = useRef(null);
  const popup = useRef(null);
  const trigger = useRef(null);

  function close(restore = true) {
    setPanel('');
    if (restore) trigger.current?.focus();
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
        setPanel('');
        trigger.current?.focus();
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
    customize: ['Customize appearance', SlidersHorizontal],
  };

  function control(id) {
    const [label, Icon] = panels[id];
    return <button type="button" className="welcome-circle" key={id} aria-label={label} title={label} aria-expanded={panel === id} aria-controls={panel === id ? 'welcome-control-panel' : undefined} onClick={event => {
      trigger.current = event.currentTarget;
      setPanel(current => current === id ? '' : id);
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
        {panel === 'menu' && <nav className="welcome-menu" aria-label="Pages and resources">
          <div className="welcome-mobile-pages"><PageLinks page="home" onNavigate={() => close(false)} /></div>
          <a href={`${import.meta.env.BASE_URL}${siteContent.links.resources}`}>Resources</a>
          <a href={`${import.meta.env.BASE_URL}${siteContent.links.classic}`}>Classic Hub</a>
        </nav>}
        {panel === 'theme' && <ThemeControls />}
        {panel === 'images' && <WallpaperControls preferences={preferences} uploads={uploads} apply={apply} onPreview={onPreview} onApply={() => close()} />}
        {panel === 'customize' && <CustomizationControls preferences={preferences} update={update} />}
      </section>}
    </header>
  );
}
