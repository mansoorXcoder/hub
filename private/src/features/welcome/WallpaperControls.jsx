import React, { useEffect, useState } from 'react';
import { welcomeImages } from '../../data/welcome';
import { appearanceDefaults, imageDefaults } from './preferences';
import { prepareImage, prepareVideo } from './uploads';
import { useObjectUrl } from './useObjectUrl';

function mediaDraft({ wallpaper, portrait, video, wallpaperType }) {
  return { wallpaper: { id: wallpaper }, portrait: { id: portrait }, video: { id: video }, wallpaperType };
}

export function WallpaperControls({ preferences, uploads, apply, onPreview, onApply, startVideo }) {
  const [kind, setKind] = useState(startVideo || preferences.wallpaperType === 'video' ? 'video' : 'wallpaper');
  const [draft, setDraft] = useState(() => mediaDraft(preferences));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const selected = draft[kind];
  const options = welcomeImages[kind];
  const isVideo = kind === 'video';
  const customBlob = selected.blob || uploads[kind];
  const customUrl = useObjectUrl(isVideo ? null : customBlob);
  const preview = selected.id === 'custom' && customUrl ? customUrl
    : (options.find(image => image.id === selected.id) || options[0])?.src;
  const hasVideo = draft.video.id !== 'custom' || Boolean(draft.video.blob || uploads.video);

  useEffect(() => { onPreview(draft); }, [draft, onPreview]);
  useEffect(() => () => onPreview(null), [onPreview]);

  function switchTab(id) {
    setKind(id);
    setError('');
    if (id === 'wallpaper') setDraft({ ...draft, wallpaperType: 'image' });
    if (id === 'video' && hasVideo) setDraft({ ...draft, wallpaperType: 'video' });
  }

  function choose(value) {
    setError('');
    setDraft(previous => ({ ...previous, [kind]: value,
      wallpaperType: kind === 'portrait' ? previous.wallpaperType : isVideo ? 'video' : 'image' }));
  }

  async function upload(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const blob = isVideo ? await prepareVideo(file) : await prepareImage(file, kind);
      choose({ id: 'custom', blob });
    } catch (reason) {
      setError(reason.message || 'This file could not be opened.');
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
      setError('Unable to save on this device. Check storage space or try a smaller file.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="welcome-image-settings">
    <div className="welcome-image-tabs" role="group" aria-label="Media to customize">
      {Object.entries({ wallpaper: 'Image', video: 'Video', portrait: 'Portrait' }).map(([id, label]) =>
        <button key={id} type="button" disabled={busy} aria-pressed={kind === id}
          onClick={() => switchTab(id)}>{label}</button>)}
    </div>
    {isVideo ? <p className="welcome-video-note">
      {draft.wallpaperType === 'video' && hasVideo
        ? 'Preview on the page. Reduced motion uses your still wallpaper.'
        : 'Choose an MP4 or WebM to preview it on the page.'}
    </p> : <img className="welcome-image-preview" src={preview} alt={`Preview of selected ${kind}`} />}
    <div className="welcome-image-options" role="group" aria-label={`Available ${kind} options`}>
      {options.map(item => <button type="button" key={item.id} disabled={busy} aria-pressed={selected.id === item.id}
        onClick={() => choose({ id: item.id })}>
        {!isVideo && <img src={item.src} alt="" loading="lazy" />}<span>{item.label}</span>
      </button>)}
      {customBlob && <button type="button" disabled={busy} aria-pressed={selected.id === 'custom'} onClick={() => choose({ id: 'custom', blob: selected.blob })}>
        {customUrl && <img src={customUrl} alt="" />}<span>My upload</span>
      </button>}
    </div>
    <label className="welcome-file-label">Upload a custom {kind}
      <input type="file" accept={isVideo ? 'video/mp4,video/webm' : 'image/png,image/jpeg,image/webp,image/avif,image/gif'} disabled={busy} onChange={upload} />
    </label>
    {error && <p className="welcome-control-error" role="alert">{error}</p>}
    <div className="welcome-panel-actions">
      <button className="welcome-action welcome-action-primary" type="button" disabled={busy || ((isVideo || draft.wallpaperType === 'video') && !hasVideo)} onClick={commit}>Apply</button>
      <button className="welcome-action" type="button" disabled={busy} onClick={() => {
        setError('');
        setKind('wallpaper');
        setDraft(mediaDraft({ ...appearanceDefaults, ...imageDefaults }));
      }}>Reset media</button>
    </div>
  </div>;
}
