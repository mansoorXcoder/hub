import React, { useState } from 'react';
import { User } from 'lucide-react';
import { assetUrl } from '../lib/webUrl';
import { profileConfig } from '../data/profile';
import { getActiveAvatarUrl } from '../data/avatars';

/**
 * Reusable ProfileAvatar Component
 *
 * Safely renders the user-supplied avatar image with automatic fallback to:
 * 1. Default initials fallback text
 * 2. Vector user blueprint icon
 * Plus active status dot indicator.
 *
 * The default `src` is now pulled from src/data/avatars.js (the active entry).
 * You can still pass a custom `src` prop to override it.
 */
export function ProfileAvatar({
  src,
  alt = profileConfig.name,
  size = 'w-16 h-16',
  iconSize = 'w-8 h-8',
  fallbackText = profileConfig.avatarFallbackText,
  showStatus = true,
  statusColor = 'bg-emerald-500',
  className = '',
}) {
  // Resolve src: prop → active avatar from avatars.js → empty
  const resolvedSrc = assetUrl(src !== undefined ? src : getActiveAvatarUrl(), true);

  const [failedSrc, setFailedSrc] = useState(null);
  const hasValidSrc = resolvedSrc && resolvedSrc !== failedSrc;

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        className={`${size} rounded-full blueprint-border flex items-center justify-center bg-theme-card shadow-md overflow-hidden transition-all duration-300`}
      >
        {hasValidSrc ? (
          <img
            src={resolvedSrc}
            alt={alt}
            className="w-full h-full object-cover"
            onError={() => setFailedSrc(resolvedSrc)}
          />
        ) : fallbackText ? (
          <span className="font-mono font-bold text-sm text-theme-accent select-none">
            {fallbackText}
          </span>
        ) : (
          <User className={`${iconSize} text-theme-text-primary`} />
        )}
      </div>

      {showStatus && (
        <span
          className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-theme-card rounded-full shadow-xs"
          title={profileConfig.status?.label || 'Active'}
        />
      )}
    </div>
  );
}
