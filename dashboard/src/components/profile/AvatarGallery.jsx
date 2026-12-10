import React, { useState } from 'react';
import { getAllAvatars, getActiveAvatarUrl } from '../../data/avatars';

/**
 * AvatarGallery
 *
 * View-only display of all profile pictures registered in src/data/avatars.js.
 * The active avatar is highlighted. To change the active picture,
 * edit the `active` field in src/data/avatars.js — this component
 * simply shows whatever is configured.
 *
 * Props:
 *   className – Optional extra Tailwind classes on the wrapper
 */
export function AvatarGallery({ className = '' }) {
  const avatars = getAllAvatars();
  const activeUrl = getActiveAvatarUrl();
  const [failedIds, setFailedIds] = useState([]);

  const markFailed = (id) =>
    setFailedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between border-b border-theme-border pb-1.5">
        <span className="font-sketch text-xs font-semibold text-theme-text-primary">
          ↓ display pictures ↓
        </span>
        <span className="font-mono text-[10px] text-theme-text-muted">
          Total: {avatars.length}
        </span>
      </div>

      <div className="space-y-2">
        {avatars.map((dp) => {
          const isActive = dp.url === activeUrl;
          const failed = failedIds.includes(dp.id);

          return (
            <div
              key={dp.id}
              className={`blueprint-border rounded-xl p-3 flex items-center gap-3 transition ${
                isActive
                  ? 'bg-theme-accent/10 border-theme-accent'
                  : 'bg-theme-surface/30 hover:bg-theme-surface/50'
              }`}
            >
              {/* Thumbnail */}
              <div className="w-10 h-10 rounded-full blueprint-border flex items-center justify-center bg-theme-card overflow-hidden shrink-0">
                {!failed ? (
                  <img
                    src={dp.url}
                    alt={dp.label}
                    className="w-full h-full object-cover"
                    onError={() => markFailed(dp.id)}
                  />
                ) : (
                  <span className="font-mono font-bold text-xs text-theme-accent select-none">
                    DP
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="min-w-0 flex-1">
                <span className="font-mono text-xs font-bold text-theme-text-primary block truncate">
                  {dp.label}
                </span>
                <span className="font-mono text-[10px] text-theme-text-muted block truncate">
                  {dp.source}
                </span>
              </div>

              {/* Active badge */}
              {isActive && (
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded border border-theme-accent bg-theme-accent/10 text-theme-accent shrink-0">
                  Active
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Edit hint */}
      <p className="font-mono text-[10px] text-theme-text-muted pt-1 leading-relaxed">
        ✎ To change your active picture, edit{' '}
        <code className="text-theme-accent">src/data/avatars.js</code> and
        set <code className="text-theme-accent">active: true</code> on the entry you want.
      </p>
    </div>
  );
}
