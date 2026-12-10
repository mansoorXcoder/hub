import { externalUrl } from '../../lib/webUrl';
import React from 'react';
import { profileConfig } from '../../data/profile';
import { portfolioWorks, milestoneTicker, cvContent, cvFileName } from '../../data/showcase';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { PageFrame, PageHeader, InPageFooter } from '../../components/shared';
import { useToast } from '../../components/Toast';
import { Download, ExternalLink } from 'lucide-react';

export function ShowcasePage() {
  const { showToast } = useToast();

  const handleDownloadCV = () => {
    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = cvFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('CV text downloaded successfully!');
  };

  return (
    <PageFrame>
      {/* ======================================================== */}
      {/* SCREEN 3: # Showcase (Sketch Page 3)                     */}
      {/* Circle avatar + CV download button +                     */}
      {/* > Portfolio - 1, > 2, > 3                                */}
      {/* ======================================================== */}
      <section id="screen-showcase" className="screen-view p-5 flex flex-col flex-1 space-y-5">

        {/* Header Title Bar with Home navigation button */}
        <PageHeader title="# Showcases" />

        {/* Top Avatar with CV download button & Live Milestone Marquee */}
        <div className="relative overflow-hidden blueprint-border rounded-xl p-4 bg-theme-surface/30 space-y-3">

          {/* Scrolling Milestone Ticker — edit items in src/data/showcase.js */}
          <div className="overflow-hidden whitespace-nowrap py-1 border-b border-theme-border text-[10px] font-mono text-theme-text-muted bg-theme-surface/50 rounded px-2">
            <div className="stream-row-2">
              {milestoneTicker.map((item, idx) => (
                <span key={idx} className="px-3 inline-block">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Avatar & CV Download Action */}
          <div className="flex flex-col items-center justify-center space-y-2 pt-1">
            <div className="relative">
              <ProfileAvatar />
            </div>

            <div className="text-center pt-0.5">
              <h2 className="font-mono text-xs font-bold text-theme-text-primary">
                {profileConfig.name}
              </h2>
              <span className="font-mono text-[10px] text-theme-text-muted">
                {profileConfig.role}
              </span>
            </div>

            <button
              type="button"
              onClick={handleDownloadCV}
              className="blueprint-border bg-theme-surface hover:bg-theme-surface-hover text-theme-text-primary rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium flex items-center gap-2 transition shadow-sm active:scale-95 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-theme-accent" />
              <span>CV download</span>
            </button>
          </div>
        </div>

        {/* Portfolio Cards Stack: > Portfolio - 1, > 2, > 3 … */}
        {/* Edit entries in src/data/showcase.js → portfolioWorks */}
        <div className="space-y-3 pt-2 flex-1">
          <div className="flex items-center justify-between border-b border-theme-border pb-1.5">
            <span className="font-sketch text-xs font-semibold text-theme-text-primary">
              ↓ portfolio entries ↓
            </span>
            <span className="font-mono text-[10px] text-theme-text-muted">
              Selected Works: {portfolioWorks.length}
            </span>
          </div>

          {/* Portfolio Cards */}
          <div className="space-y-3">
            {portfolioWorks.map((work) => (
              <div
                key={work.id}
                className="blueprint-border rounded-xl p-3.5 bg-theme-surface/40 hover:bg-theme-surface transition space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-theme-text-primary">
                    {work.title}
                  </span>
                  <span className={`font-mono text-[10px] border px-1.5 py-0.5 rounded ${work.badgeColor}`}>
                    {work.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-bold text-theme-accent group-hover:underline">
                    {work.name}
                  </h3>
                  <p className="font-mono text-xs text-theme-text-secondary leading-relaxed mt-1">
                    {work.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-[10px] text-theme-text-muted">
                    {work.tech}
                  </span>
                  <a
                    href={externalUrl(work.url) ?? undefined}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-theme-accent hover:opacity-80 flex items-center gap-1 font-semibold"
                  >
                    <span>{work.actionLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* In-frame footer */}
        <InPageFooter />

      </section>
    </PageFrame>
  );
}
