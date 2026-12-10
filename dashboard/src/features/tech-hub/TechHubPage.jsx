import { externalUrl } from '../../lib/webUrl';
import React from 'react';
import { profileConfig } from '../../data/profile';
import { techStream1, techStream2, curatedBookmarks } from '../../data/techhub';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { PageFrame, PageHeader, InPageFooter } from '../../components/shared';
import { Sparkles, ExternalLink } from 'lucide-react';

export function TechHubPage() {
  return (
    <PageFrame>
      {/* ======================================================== */}
      {/* SCREEN 5: # Tech Hub (Sketch Page 5)                     */}
      {/* Avatar with star/sparkles decorations +                  */}
      {/* "few lines scrolling" marquee +                          */}
      {/* large curly bracket container "# link block"             */}
      {/* ======================================================== */}
      <section id="screen-techhub" className="screen-view p-5 flex flex-col flex-1 space-y-5">

        {/* Header Title Bar with Home navigation button */}
        <PageHeader title="# Tech Hub" />

        {/* Avatar flanked with star / sparkle sketch icons & Ambient Tech Backdrop */}
        <div className="relative overflow-hidden blueprint-border rounded-xl p-4 bg-theme-surface/40 shadow-md">
          {/* Background matrix pulse glow */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-theme-aura-glow rounded-full blur-xl pointer-events-none pulse-glow-bg" />

          <div className="text-center pt-1 relative z-10">
            <div className="flex items-center justify-center gap-3">
              <div className="flex flex-col gap-1 text-amber-400 animate-pulse">
                <Sparkles className="w-4 h-4" />
                <Sparkles className="w-3 h-3 opacity-70" />
              </div>

              <div className="relative">
                <ProfileAvatar size="w-16 h-16" />
              </div>

              <div className="flex flex-col gap-1 text-amber-400 animate-pulse">
                <Sparkles className="w-3 h-3 opacity-70" />
                <Sparkles className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-2">
              <span className="font-mono text-xs font-bold text-theme-text-primary block">
                {profileConfig.name} • Technical Sandbox
              </span>
              <span className="font-mono text-[10px] text-theme-accent mt-0.5 block">
                Kernel v6.4 • Node Cluster OK • Active Nodes
              </span>
            </div>
          </div>
        </div>

        {/* "few lines scrolling" Dual-Direction Ticker Marquees */}
        {/* Edit stream items in src/data/techhub.js */}
        <div className="space-y-1.5">
          <span className="font-sketch text-xs text-theme-text-muted block text-center">
            ↓ few lines scrolling ↓
          </span>

          {/* Stream row 1 (Left stream) */}
          <div className="blueprint-border rounded-lg bg-theme-surface/70 py-1.5 px-2 overflow-hidden font-mono text-[11px] text-emerald-400">
            <div className="stream-row-1">
              {techStream1.map((item, idx) => (
                <span key={idx} className="px-3">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Stream row 2 (Right stream) */}
          <div className="blueprint-border rounded-lg bg-theme-surface/40 py-1 px-2 overflow-hidden font-mono text-[10px] text-theme-text-secondary">
            <div className="stream-row-2">
              {techStream2.map((item, idx) => (
                <span key={idx} className="px-3">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* # link block with curly brackets { ... } as explicitly drawn */}
        {/* Edit bookmarks in src/data/techhub.js → curatedBookmarks */}
        <div className="flex-1 space-y-2 pt-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-theme-text-primary">
              # link block &#123;
            </span>
            <span className="font-mono text-[10px] text-theme-text-muted">
              curated bookmarks ({curatedBookmarks.length})
            </span>
          </div>

          {/* Bracketed content box */}
          <div className="blueprint-border rounded-xl p-3 bg-theme-surface/30 space-y-2.5 ml-2 border-l-4 border-l-theme-accent">
            {curatedBookmarks.map((bookmark) => (
              <a
                key={bookmark.id}
                href={externalUrl(bookmark.url) ?? undefined}
                target="_blank"
                rel="noreferrer"
                className="blueprint-border rounded-lg p-2.5 bg-theme-card hover:bg-theme-surface transition flex items-center justify-between group block"
              >
                <div className="min-w-0 pr-2">
                  <span className="font-mono text-xs font-bold text-theme-text-primary group-hover:text-theme-accent transition block truncate">
                    • {bookmark.title}
                  </span>
                  <span className="font-mono text-[10px] text-theme-text-muted block truncate mt-0.5">
                    {bookmark.description}
                  </span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-theme-text-muted group-hover:text-theme-text-primary shrink-0 transition" />
              </a>
            ))}
          </div>

          <div className="font-mono text-xs font-bold text-theme-text-primary">
            &#125;
          </div>
        </div>

        {/* In-frame footer */}
        <InPageFooter />

      </section>
    </PageFrame>
  );
}
