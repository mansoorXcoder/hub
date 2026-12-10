import React from 'react';
import { profileConfig } from '../../data/profile';

/**
 * StudyDetails
 *
 * Renders the "↓ study details ↓" right-column panel on the Home page.
 * Data comes from profileConfig.studyDetails — edit in src/data/profile.js.
 *
 * Props:
 *   details – Optional override array; defaults to profileConfig.studyDetails
 */
export function StudyDetails({ details = profileConfig.studyDetails }) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between border-b border-theme-border pb-1.5">
        <span className="font-sketch text-xs font-semibold text-theme-text-primary block">
          ↓ study details ↓
        </span>
        <span className="font-mono text-[10px] text-theme-text-muted">
          Records: {details.length}
        </span>
      </div>

      <div className="space-y-2">
        {details.map((detail) => (
          <div
            key={detail.id}
            className="blueprint-border rounded-xl p-3 bg-theme-surface/30 hover:bg-theme-surface/50 transition flex flex-col justify-between shadow-xs min-h-[46px]"
          >
            <div className="flex items-start justify-between gap-1">
              <h4 className="font-mono text-xs font-bold text-theme-text-primary">
                {detail.title}
              </h4>
              <span className="font-mono text-[10px] text-theme-text-muted bg-theme-card px-1.5 py-0.5 rounded border border-theme-border shrink-0">
                {detail.badge}
              </span>
            </div>
            {detail.subtitle && (
              <span className="text-[10px] text-theme-accent font-mono mt-0.5">
                {detail.subtitle}
              </span>
            )}
            <p className="text-[11px] text-theme-text-secondary mt-1 font-mono leading-relaxed">
              {detail.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
