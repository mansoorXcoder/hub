import React, { useEffect, useRef, useState } from 'react';
import { loadImage, saveImages, prepareImage } from '../welcome/uploads';
import { useObjectUrl } from '../welcome/useObjectUrl';
import { welcomeImages } from '../../data/welcome';
import character from '../../assets/illustrations/leaf.png';

const options = {
  wallpaper: welcomeImages.wallpaper,
  artwork: [{ id: 'leaf', label: 'Leaf portrait', src: character }, ...welcomeImages.portrait],
};
const key = 'hub_connections_v1';
const defaults = { wallpaper: 'spring-railway', artwork: 'leaf', x: 0, y: 0, scale: 100 };
const ranges = [
  ['x', 'Horizontal', -45, 45],
  ['y', 'Vertical', -45, 45],
  ['scale', 'Scale', 40, 170],
];

export function Images() {
  const [saved, setSaved] = useState(() => {
    const settings = { ...defaults };
    try {
      const values = JSON.parse(localStorage.getItem(key)) || {};
      for (const [id, , min, max] of ranges) {
        if (Number.isFinite(values[id])) settings[id] = Math.max(min, Math.min(max, values[id]));
      }
      for (const type of Object.keys(options)) {
        if (values[type] === 'custom' || options[type].some((item) => item.id === values[type]))
          settings[type] = values[type];
      }
    } catch {
      /* Keep the defaults if storage is unavailable. */
    }
    return settings;
  });
  const [draft, setDraft] = useState(saved);
  const [kind, setKind] = useState('');
  const [files, setFiles] = useState({});
  const [upload, setUpload] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const dialog = useRef(null);
  const wallpaper = useObjectUrl((kind === 'wallpaper' && upload) || files.wallpaper);
  const artwork = useObjectUrl((kind === 'artwork' && upload) || files.artwork);

  useEffect(() => {
    for (const type of Object.keys(options)) {
      loadImage('connections-' + type)
        .then((blob) => {
          if (blob instanceof Blob) setFiles((old) => ({ [type]: blob, ...old }));
        })
        .catch(() => {});
    }
  }, []);

  function source(type, url) {
    if (draft[type] === 'custom' && url) return url;
    const choice = draft[type] === 'custom' ? defaults[type] : draft[type];
    return options[type].find((item) => item.id === choice).src;
  }
  const change = (values) => setDraft((old) => ({ ...old, ...values }));

  async function choose(file) {
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      setUpload(await prepareImage(file, kind));
      change({ [kind]: 'custom' });
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function apply() {
    setBusy(true);
    try {
      if (draft[kind] === 'custom' && upload) {
        await saveImages([['connections-' + kind, upload]]);
        setFiles((old) => ({ ...old, [kind]: upload }));
      }
      localStorage.setItem(key, JSON.stringify(draft));
      setSaved(draft);
      dialog.current.close();
    } catch {
      setError('Unable to save. Check browser storage.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <img className="cx-wall" alt="" src={source('wallpaper', wallpaper)} />
      <div className="cx-art">
        <img
          alt=""
          src={source('artwork', artwork)}
          style={{
            transform: 'translate(' + draft.x + '%, ' + draft.y + '%) scale(' + draft.scale / 100 + ')',
          }}
        />
      </div>
      <div className="cx-tools">
        {['Wallpaper', 'Artwork'].map((label) => (
          <button
            key={label}
            onClick={() => {
              setKind(label.toLowerCase());
              setDraft(saved);
              setError('');
              dialog.current.showModal();
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Image settings"
        onCancel={(e) => busy && e.preventDefault()}
        onClose={() => {
          setKind('');
          setDraft(saved);
          setUpload(null);
        }}
      >
        {kind && (
          <fieldset disabled={busy}>
            <legend>Choose {kind}</legend>
            <select
              aria-label={kind + ' preset'}
              value={draft[kind]}
              onChange={(e) => change({ [kind]: e.target.value })}
            >
              {options[kind].map((item) => (
                <option value={item.id} key={item.id}>
                  {item.label}
                </option>
              ))}
              {(upload || files[kind]) && <option value="custom">My upload</option>}
            </select>
            <input
              type="file"
              aria-label={'Upload ' + kind}
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => choose(e.target.files[0])}
            />
            {kind === 'artwork' &&
              ranges.map(([id, label, min, max]) => (
                <label key={id}>
                  {label}
                  <input
                    type="range"
                    min={min}
                    max={max}
                    value={draft[id]}
                    onChange={(e) => change({ [id]: Number(e.target.value) })}
                  />
                </label>
              ))}
            {error && <p role="alert">{error}</p>}
            <div>
              <button
                onClick={() =>
                  change(
                    kind === 'artwork'
                      ? { ...defaults, wallpaper: draft.wallpaper }
                      : { wallpaper: defaults.wallpaper },
                  )
                }
              >
                Reset
              </button>
              <button onClick={() => dialog.current.close()}>Cancel</button>
              <button onClick={apply}>Apply</button>
            </div>
          </fieldset>
        )}
      </dialog>
    </>
  );
}
