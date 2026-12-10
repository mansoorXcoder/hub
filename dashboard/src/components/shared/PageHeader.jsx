import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Palette } from 'lucide-react';
import { AppearanceSettings } from '../AppearanceSettings';
import { routes } from '../../config/routes';

/**
 * PageHeader
 *
 * Shared title-bar header used at the top of every blueprint screen section.
 * Renders the screen label on the left and an optional right-side slot
 * (defaults to a "Home" back-link button, can be overridden via `rightSlot`).
 *
 * Props:
 *   title      – Screen label text (e.g. "# Home Page")
 *   rightSlot  – Optional JSX to replace the default Home button
 *   showHome   – Set false to hide the default Home button (default: true)
 */
export function PageHeader({ title, rightSlot, showHome = true }) {
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const closeAppearance = useCallback(() => setAppearanceOpen(false), []);
  const defaultRight = showHome ? (
    <Link
      to={routes.home}
      className="font-mono text-[11px] text-theme-text-secondary hover:text-theme-text-primary bg-theme-surface/70 hover:bg-theme-surface border border-theme-border px-2 py-0.5 rounded transition flex items-center gap-1 cursor-pointer select-none"
    >
      <Home className="w-3 h-3 text-theme-accent" />
      <span>Home</span>
    </Link>
  ) : null;

  return (
    <div className="flex items-center justify-between pb-2 border-b border-dashed border-theme-border-dashed">
      <span className="font-mono text-xs font-bold text-theme-text-muted uppercase tracking-wider">
        {title}
      </span>
      <div className="flex items-center gap-2">
        {rightSlot !== undefined ? rightSlot : defaultRight}
        <button
          type="button"
          aria-label="Appearance settings"
          aria-haspopup="dialog"
          onClick={() => setAppearanceOpen(true)}
          className="bg-theme-surface/70 hover:bg-theme-surface border border-theme-border rounded px-2 py-1 text-theme-accent"
        >
          <Palette className="w-3.5 h-3.5" />
        </button>
      </div>
      <AppearanceSettings isOpen={appearanceOpen} onClose={closeAppearance} />
    </div>
  );
}
