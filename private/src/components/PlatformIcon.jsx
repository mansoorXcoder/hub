import React, { useId } from 'react';
import mark from '../assets/icons/mark.svg';
import tailwind from '../assets/icons/tailwind.svg';
import lucide from '../assets/icons/lucide.svg';
import mdn from '../assets/icons/mdn.svg';
import python from '../assets/icons/python.svg';

const techIcons = { 'pe-lab': mark, tailwind, lucide, mdn, python };


/**
 * Authentic SVG platform icons for developer and social platforms.
 * Avoids third-party icon library trademark omissions.
 */
export function PlatformIcon({ name, className = "w-5 h-5", color }) {
  const iconKey = (name || '').toLowerCase();

  const gradientId = useId();
  if (Object.hasOwn(techIcons, iconKey)) {
    return <img className={className} src={techIcons[iconKey]} alt="" width="24" height="24" />;
  }

  switch (iconKey) {
    case 'linkedin':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" style={{ color: color || '#0a66c2' }} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
      );

    case 'github':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
        </svg>
      );

    case 'instagram':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f09433"/>
              <stop offset="50%" stopColor="#dc2743"/>
              <stop offset="100%" stopColor="#bc1888"/>
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5" stroke={`url(#${gradientId})`} strokeWidth="2"/>
          <circle cx="12" cy="12" r="4" stroke={`url(#${gradientId})`} strokeWidth="2"/>
          <circle cx="17.5" cy="6.5" r="1" fill={`url(#${gradientId})`}/>
        </svg>
      );

    case 'snapchat':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#fffc00" aria-hidden="true">
          <path d="M12 2.1c-3.25 0-5.7 2.36-5.7 5.64v1.3c0 .5-.23 1.18-.62 1.64-.35.4-.87.68-1.48.83-.35.09-.56.38-.51.72.07.43.56.61 1.08.75.52.14 1.02.25 1.22.58.12.2.1.48-.06.83-.18.4-.08.7.27.82.32.11.65.12.98.08.3-.03.67-.01.94.17.34.23.62.65 1.05.96.65.47 1.42.7 2.31.7h.05c.89 0 1.66-.23 2.31-.7.43-.31.71-.73 1.05-.96.27-.18.64-.2.94-.17.33.04.66.03.98-.08.35-.12.45-.42.27-.82-.16-.35-.18-.63-.06-.83.2-.33.7-.44 1.22-.58.52-.14 1.01-.32 1.08-.75.05-.34-.16-.63-.51-.72-.61-.15-1.13-.43-1.48-.83-.39-.46-.62-1.14-.62-1.64v-1.3C17.7 4.46 15.25 2.1 12 2.1z"/>
        </svg>
      );

    case 'leetcode':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M16.5 3.5 13 7l4 4 3.5-3.5" stroke="#f89f1b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M13 7 8 12l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 12h12" stroke="#f89f1b" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      );

    case 'hackerrank':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#2ec866" aria-hidden="true">
          <path d="M7 3h3v6h4V3h3v18h-3v-6h-4v6H7z"/>
        </svg>
      );

    case 'freefire':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2c2.2 3.1 1.7 5.1.5 6.8 2.9-1 5.1.8 5.8 3.4.8 3.2-1.7 7.2-6.3 9.8-4.6-2.6-7.1-6.6-6.3-9.8.6-2.6 2.9-4.4 5.8-3.4C10.3 7.1 9.8 5.1 12 2z" fill="#f97316"/>
        </svg>
      );

    case 'mail':
    case 'email':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2"/>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
      );

    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <path d="m10 15 5-3-5-3v6z"/>
        </svg>
      );
  }
}
