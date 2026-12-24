import React from 'react';
import { SafeImage } from '../../components/PageStatus';
import { artwork, fallbackArtwork } from '../../data/artwork';

export function Art({ name, src, alt, className = '', eager = false }) {
  const image = Object.hasOwn(artwork, name) ? artwork[name] : {};
  return <SafeImage className={className} src={src || image.src} fallback={src && image.src ? image.src : fallbackArtwork} width="512" height="512" alt={alt ?? image.alt ?? ''} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : undefined} />;
}

export function Filters({ label, options, value, onChange }) {
  return (
    <div className="dash-filters" role="group" aria-label={label}>
      {options.map(option => <button type="button" key={option} aria-pressed={value === option} onClick={() => onChange(option)}>{option}</button>)}
    </div>
  );
}

export function Search({ label, value, onChange }) {
  return <label className="dash-form">
    <span className="sr-only">{label}</span>
    <input type="search" placeholder={label} value={value} onChange={event => onChange(event.target.value)} />
  </label>;
}
