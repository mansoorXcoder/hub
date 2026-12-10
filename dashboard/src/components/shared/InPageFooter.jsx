import React from 'react';
import { profileConfig } from '../../data/profile';

/**
 * InPageFooter
 *
 * Shared footer bar rendered inside the blueprint screen card frame
 * (not the global site footer). Shows "footer • Name © Year".
 *
 * Props:
 *   className – Optional extra Tailwind classes
 */
export function InPageFooter({ className = '' }) {
  return (
    <div className={`blueprint-border rounded-lg p-2.5 bg-theme-surface/60 text-center mt-auto ${className}`}>
      <span className="font-mono text-xs font-bold uppercase tracking-wider text-theme-text-secondary">
        footer • {profileConfig.shortName} © {new Date().getFullYear()}
      </span>
    </div>
  );
}
