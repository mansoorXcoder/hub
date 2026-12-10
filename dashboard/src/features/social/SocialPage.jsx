import { externalUrl } from '../../lib/webUrl';
import React from 'react';
import { profileConfig } from '../../data/profile';
import { socialAccounts, getVerifiedHandlesMarquee } from '../../data/social';
import { WavyLine } from '../../components/WavyLine';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { PlatformIcon } from '../../components/PlatformIcon';
import { PageFrame, PageHeader, InPageFooter } from '../../components/shared';
import { useToast } from '../../components/Toast';
import { Share2, ArrowUpRight, Copy } from 'lucide-react';

export function SocialPage() {
  const { showToast } = useToast();
  const marqueeItems = getVerifiedHandlesMarquee();
  // Filter active accounts only (per strict Zero Placeholder rule)
  const activeAccounts = socialAccounts.filter((acc) => acc.active);

  const handleCopy = (e, value, label) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      navigator.clipboard.writeText(value);
      showToast(`Copied ${label}: ${value}`);
    } catch {
      showToast(`Copy failed, ID: ${value}`);
    }
  };

  return (
    <PageFrame>
      {/* ======================================================== */}
      {/* SCREEN 2: # Social Media (Sketch Page 2)                 */}
      {/* Circle avatar + wavy lines + few lines text +            */}
      {/* Vertical link cards ("I used for my old code")           */}
      {/* ======================================================== */}
      <section id="screen-socialhub" className="screen-view p-5 flex flex-col flex-1 space-y-5">

        {/* Header Title Bar with Home navigation button */}
        <PageHeader title="# Social Media" />

        {/* Social Profile Card with Dynamic Handle Marquee Stream */}
        <div className="relative overflow-hidden blueprint-border rounded-xl p-4 bg-theme-surface/30 space-y-3">

          {/* Marquee Stream 1: Leftward scrolling verified handles */}
          <div className="overflow-hidden whitespace-nowrap py-1 border-b border-theme-border text-[10px] font-mono text-theme-text-muted">
            <div className="stream-row-1">
              {/* Loop 1 */}
              {marqueeItems.map((item, idx) => (
                <span key={`mq1-${idx}`} className="px-3 inline-block">
                  {item.label}
                </span>
              ))}
              {/* Loop 2 for seamless continuous scroll */}
              {marqueeItems.map((item, idx) => (
                <span key={`mq2-${idx}`} className="px-3 inline-block">
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          {/* Avatar with wavy accents + "few lines" text below */}
          <div className="text-center space-y-2 pt-1">
            <div className="flex items-center justify-center gap-3">
              <WavyLine className="text-theme-border" />
              {/* Robust Profile Avatar with fallback */}
              <ProfileAvatar />
              <WavyLine className="text-theme-border" />
            </div>

            <div className="pt-0.5">
              <h2 className="font-mono text-xs font-bold text-theme-text-primary">
                {profileConfig.name}
              </h2>
              <span className="font-sketch text-xs text-theme-text-muted font-semibold block mt-1">
                ↓ few lines ↓
              </span>
              <p className="text-xs text-theme-text-secondary max-w-sm mx-auto leading-relaxed pt-1 font-mono">
                {profileConfig.socialIntro}
              </p>
            </div>
          </div>
        </div>

        {/* Vertical cards labeled "I used for my old code" as drawn */}
        <div className="space-y-2 flex-1 pt-2">
          <span className="font-sketch text-xs font-semibold text-theme-text-primary block">
            ← I used for my old code
          </span>

          {/* Verified Cards stacked vertically */}
          <div className="space-y-2.5">
            {activeAccounts.map((account) => {
              const isSpecialCopy = account.id === 'freefire' || account.id === 'email';

              return (
                <div
                  key={account.id}
                  className="blueprint-border rounded-xl p-3.5 bg-theme-surface/40 hover:bg-theme-surface transition flex items-center justify-between group"
                >
                  <a
                    href={externalUrl(account.profileUrl, true) ?? undefined}
                    target={account.profileUrl.startsWith('mailto:') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 flex-1 min-w-0"
                  >
                    <PlatformIcon name={account.icon || account.id} className="w-5 h-5 shrink-0" />
                    <div className="min-w-0">
                      <span className="font-mono text-xs font-bold text-theme-text-primary block group-hover:text-theme-accent transition truncate">
                        {account.platform}
                      </span>
                      <span className="text-[11px] text-theme-text-muted font-mono block truncate">
                        {account.subtext}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {isSpecialCopy && (
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, account.copyValue, account.platform)}
                        title={`Copy ${account.platform}`}
                        className="p-1.5 rounded-lg border border-theme-border bg-theme-card text-theme-text-muted hover:text-theme-accent hover:border-theme-accent transition cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <a
                      href={externalUrl(account.profileUrl, true) ?? undefined}
                      target={account.profileUrl.startsWith('mailto:') ? '_self' : '_blank'}
                      rel="noopener noreferrer"
                      className="p-1 text-theme-text-muted group-hover:text-theme-text-primary transition"
                      aria-label={`Open ${account.platform}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* In-frame footer */}
        <InPageFooter />

      </section>
    </PageFrame>
  );
}
