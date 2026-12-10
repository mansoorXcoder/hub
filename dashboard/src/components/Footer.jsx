import React from 'react';
import { profileConfig } from '../data/profile';
import { ArrowUp, Mail } from 'lucide-react';
import { PlatformIcon } from './PlatformIcon';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full mt-10 border-t border-theme-border bg-theme-bg/80 text-theme-text-muted transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">

          {/* Identity & Status */}
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <span className="font-bold text-theme-text-primary">
              {profileConfig.name}
            </span>
            <span className="hidden sm:inline opacity-40">|</span>
            <span className="text-[11px] text-theme-text-secondary">
              {profileConfig.institution}
            </span>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${profileConfig.email}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg blueprint-border bg-theme-card text-theme-text-secondary hover:text-theme-text-primary transition"
            >
              <Mail className="w-3 h-3 text-theme-accent" />
              <span>Email</span>
            </a>

            <a
              href="https://github.com/mansoorXcoder/profiles"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg blueprint-border bg-theme-card text-theme-text-secondary hover:text-theme-text-primary transition"
            >
              <PlatformIcon name="github" className="w-3 h-3" />
              <span>Source</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-1.5 rounded-lg blueprint-border bg-theme-card text-theme-text-muted hover:text-theme-text-primary hover:bg-theme-surface transition cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-dashed border-theme-border flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono opacity-80 gap-2">
          <p>© {new Date().getFullYear()} {profileConfig.shortName}. All verified repo data preserved.</p>
          <p className="flex items-center gap-1.5">
            <span>GitHub Pages HashRouter</span>
            <span>•</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Blueprint v2.0
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
