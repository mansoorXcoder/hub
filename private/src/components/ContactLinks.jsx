import React from 'react';
import { getActiveSocials } from '../data/social';
import { PlatformIcon } from './PlatformIcon';

const contacts = getActiveSocials().filter(account => ['github', 'linkedin', 'email', 'instagram'].includes(account.id));

export function ContactLinks({ dock = false }) {
  return <nav className={dock ? 'welcome-dock welcome-glass' : 'dash-actions dash-contacts'} aria-label="Contact">
    {contacts.map(({ id, platform, profileUrl }) =>
      <a key={id} className={dock ? 'welcome-circle' : 'dash-button'} href={profileUrl}
        target={id === 'email' ? undefined : '_blank'} rel="noreferrer" aria-label={platform} title={platform}>
        <PlatformIcon name={id} className="w-5 h-5" />
        {!dock && platform}
      </a>)}
  </nav>;
}
