import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navItems } from '../data/navigation';
import { profileConfig } from '../data/profile';
import { useTheme } from '../context/ThemeContext';
import { AppearanceSettings } from './AppearanceSettings';
import {
  Home,
  Share2,
  Briefcase,
  Layers,
  Cpu,
  Palette,
  Sun,
  Moon,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const { mode, toggleMode, currentTheme } = useTheme();
  const location = useLocation();

  const isCurrent = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const getNavIcon = (iconName) => {
    switch (iconName) {
      case 'home':
        return <Home className="w-3.5 h-3.5" />;
      case 'share2':
        return <Share2 className="w-3.5 h-3.5" />;
      case 'briefcase':
        return <Briefcase className="w-3.5 h-3.5" />;
      case 'layers':
        return <Layers className="w-3.5 h-3.5" />;
      case 'cpu':
        return <Cpu className="w-3.5 h-3.5" />;
      default:
        return <Home className="w-3.5 h-3.5" />;
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-theme-bg/90 backdrop-blur-md border-b border-theme-border transition-colors duration-300">
        <div className="max-w-5xl lg:max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">

          {/* Brand Logo / Identity */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none rounded-lg shrink-0"
          >
            <div className="w-8 h-8 rounded-lg blueprint-border bg-theme-card flex items-center justify-center font-mono font-bold text-xs text-theme-accent group-hover:bg-theme-surface transition">
              {profileConfig.avatarFallbackText || 'MK'}
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-bold text-xs text-theme-text-primary tracking-tight group-hover:text-theme-accent transition">
                {profileConfig.shortName || 'Mansoor'}
              </span>
              <span className="font-mono text-[9px] text-theme-text-muted uppercase tracking-wider">
                Digital Hub
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links for all 5 screens */}
          <nav className="hidden md:flex items-center gap-1 font-mono text-xs overflow-x-auto py-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active = isCurrent(item.path);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`px-2.5 py-1.5 rounded-lg blueprint-border flex items-center gap-1.5 transition shrink-0 ${
                    active
                      ? 'bg-theme-surface text-theme-text-primary font-bold shadow-xs'
                      : 'bg-theme-card/60 text-theme-text-muted hover:text-theme-text-primary hover:bg-theme-surface/50 border-transparent'
                  }`}
                >
                  {getNavIcon(item.icon)}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Toolbar: Theme Toggle + Palette Settings + GitHub */}
          <div className="flex items-center gap-2 shrink-0">

            {/* Quick Light / Dark mode toggle */}
            <button
              type="button"
              onClick={toggleMode}
              title={`Switch to ${mode === 'dark' ? 'Light' : 'Dark'} mode`}
              className="p-1.5 rounded-lg blueprint-border bg-theme-card text-theme-text-secondary hover:text-theme-text-primary hover:bg-theme-surface transition cursor-pointer"
              aria-label="Toggle mode"
            >
              {mode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Appearance / Palette Settings Modal trigger */}
            <button
              type="button"
              onClick={() => setAppearanceOpen(true)}
              className="px-2.5 py-1.5 rounded-lg blueprint-border bg-theme-card text-theme-text-primary hover:bg-theme-surface text-xs font-mono flex items-center gap-1.5 transition cursor-pointer shadow-xs"
              title="Theme Settings"
            >
              <Palette className="w-3.5 h-3.5 text-theme-accent" />
              <span className="hidden sm:inline font-semibold">{currentTheme.name}</span>
            </button>

            {/* Verified GitHub handle link */}
            <a
              href="https://github.com/mansoorXcoder"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg blueprint-border bg-theme-card text-theme-text-muted hover:text-theme-text-primary text-xs font-mono hover:bg-theme-surface transition"
            >
              <span>@mansoorXcoder</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg blueprint-border bg-theme-card text-theme-text-primary hover:bg-theme-surface"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-theme-border bg-theme-card p-4 space-y-2 font-mono text-xs animate-fade-in">
            <div className="text-[10px] text-theme-text-muted uppercase tracking-wider mb-2 font-sketch">
              ↓ blueprint screens ↓
            </div>
            {navItems.map((item) => {
              const active = isCurrent(item.path);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-2.5 rounded-lg blueprint-border flex items-center justify-between ${
                    active ? 'bg-theme-surface text-theme-text-primary font-bold' : 'text-theme-text-muted hover:bg-theme-surface/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {getNavIcon(item.icon)}
                    <span># {item.label}</span>
                  </div>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-theme-card border border-theme-border text-theme-text-muted">
                    {item.badge}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Standalone Appearance & Theming Modal */}
      <AppearanceSettings
        isOpen={appearanceOpen}
        onClose={() => setAppearanceOpen(false)}
      />
    </>
  );
}
