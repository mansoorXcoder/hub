import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Palette, X, Check, Sparkles } from 'lucide-react';

/**
 * Standalone Appearance & Theming Settings Component
 *
 * Allows users to switch between the 4 designated palettes:
 * - Deep Forest
 * - Groza Storm
 * - Midnight Slate
 * - Midnight Blue
 *
 * And toggle between Dark & Light modes with persistent state and real-time previews.
 */
export function AppearanceSettings({ isOpen, onClose }) {
  const { palette, mode, setPalette, setMode, toggleMode, allPalettes, currentTheme } = useTheme();
  const modalRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const panel = modalRef.current;
    const focusable = () => [...panel.querySelectorAll('button:not([disabled]), a[href], input:not([disabled])')];
    focusable()[0]?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const buttons = focusable();
      const first = buttons[0];
      const last = buttons.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appearance-settings-title"
      onClick={(e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        className="w-full max-w-md bg-theme-card blueprint-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-theme-text-primary"
      >
        {/* Header Bar */}
        <div className="p-4 border-b border-dashed border-theme-border flex items-center justify-between bg-theme-surface/50">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-theme-accent" />
            <h2 id="appearance-settings-title" className="font-mono text-xs font-bold uppercase tracking-wider">
              # Appearance & Theming
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-theme-text-muted hover:text-theme-text-primary hover:bg-theme-surface transition"
            aria-label="Close settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-5 overflow-y-auto">

          {/* 1. Mode Toggle: Light vs Dark */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-sketch text-xs font-semibold text-theme-text-secondary">↓ color mode ↓</span>
              <span className="font-mono text-[10px] text-theme-text-muted uppercase">Active: {mode}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-theme-surface/60 p-1 rounded-xl blueprint-border">
              <button
                type="button"
                onClick={() => setMode('dark')}
                className={`py-2 px-3 rounded-lg font-mono text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                  mode === 'dark'
                    ? 'bg-theme-card text-theme-accent shadow-sm blueprint-border'
                    : 'text-theme-text-muted hover:text-theme-text-primary'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark Mode</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('light')}
                className={`py-2 px-3 rounded-lg font-mono text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                  mode === 'light'
                    ? 'bg-theme-card text-theme-accent shadow-sm blueprint-border'
                    : 'text-theme-text-muted hover:text-theme-text-primary'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light Mode</span>
              </button>
            </div>
          </div>

          {/* 2. Palettes Selection */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-sketch text-xs font-semibold text-theme-text-secondary">↓ select palette ↓</span>
              <span className="font-mono text-[10px] text-theme-text-muted">{Object.keys(allPalettes).length} Themes Available</span>
            </div>

            <div className="space-y-2">
              {Object.values(allPalettes).map((p) => {
                const isSelected = palette === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPalette(p.id)}
                    className={`w-full text-left p-3 rounded-xl blueprint-border transition cursor-pointer flex flex-col gap-2 relative group ${
                      isSelected
                        ? 'bg-theme-surface ring-1 ring-theme-accent'
                        : 'bg-theme-surface/30 hover:bg-theme-surface/70'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <span className="font-mono text-xs font-bold text-theme-text-primary flex items-center gap-1.5">
                          <span>{p.name}</span>
                          {isSelected && <span className="text-[10px] font-mono text-theme-accent">● Active</span>}
                        </span>
                        <span className="text-[10px] text-theme-text-muted block mt-0.5">
                          {p.tagline}
                        </span>
                      </div>

                      {isSelected ? (
                        <div className="w-5 h-5 rounded-full bg-theme-accent text-theme-card flex items-center justify-center shadow-xs">
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-theme-border opacity-40 group-hover:opacity-100 transition" />
                      )}
                    </div>

                    {/* Palette Swatch Bar */}
                    <div className="flex h-3 w-full rounded-md overflow-hidden border border-black/20 shadow-xs">
                      {p.swatches.map((hex, index) => (
                        <div
                          key={index}
                          className="flex-1 h-full"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Active Tokens Reference */}
          <div className="p-3 rounded-xl bg-theme-surface/40 blueprint-border text-xs font-mono space-y-1 text-theme-text-muted">
            <div className="text-[10px] uppercase font-bold text-theme-accent mb-1">
              Active Design Tokens:
            </div>
            <div className="flex justify-between text-[11px]">
              <span>Background:</span>
              <span className="font-bold text-theme-text-primary">{currentTheme.tokens[mode].bg}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span>Card / Canvas:</span>
              <span className="font-bold text-theme-text-primary">{currentTheme.tokens[mode].card}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span>Border:</span>
              <span className="font-bold text-theme-text-primary">{currentTheme.tokens[mode].border}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span>Accent:</span>
              <span className="font-bold text-theme-accent">{currentTheme.tokens[mode].accent}</span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-3 border-t border-theme-border bg-theme-surface/30 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-theme-accent text-theme-card font-mono text-xs font-bold hover:opacity-90 transition cursor-pointer shadow-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
