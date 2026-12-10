import React from 'react';
import stationPortrait from '../../assets/illustrations/station-portrait.webp';
import coastalPortrait from '../../assets/illustrations/coastal-portrait.webp';
import eveningPortrait from '../../assets/illustrations/evening-portrait.webp';
import torii from '../../assets/landscapes/torii.webp';
import canal from '../../assets/landscapes/canal.webp';
import railway from '../../assets/landscapes/railway.webp';

const images = { 'station-portrait': stationPortrait, 'coastal-portrait': coastalPortrait, 'evening-portrait': eveningPortrait, torii, canal, railway };

export function Art({ name, alt = '', className = '', eager = false }) {
  return <img className={className} src={images[name]} width="512" height="512" alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : undefined} />;
}

export function Filters({ label, options, value, onChange }) {
  return (
    <div className="dash-filters" role="group" aria-label={label}>
      {options.map(option => <button type="button" key={option} aria-pressed={value === option} onClick={() => onChange(option)}>{option}</button>)}
    </div>
  );
}
