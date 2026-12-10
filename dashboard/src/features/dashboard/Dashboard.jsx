import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Flower2, Moon, Settings2, Sparkles, Sun } from 'lucide-react';
import { hubLinks, PageLinks } from '../../components/HubNavigation';
import { AppearanceSettings } from '../../components/AppearanceSettings';
import { useTheme } from '../../context/ThemeContext';
import { profileConfig as profile } from '../../data/profile';
import { siteContent } from '../../data/site';
import { pageTitles, routes } from '../../config/routes';
import { assetUrl } from '../../lib/webUrl';
import './dashboard.css';

const quickLinks = hubLinks.filter(([page]) => ['home', 'about', 'projects', 'connections', 'contact'].includes(page));

export function Dashboard({ page, children }) {
  const { mode, toggleMode } = useTheme();
  const { pathname, hash } = useLocation();
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const main = useRef(null);
  const previousPath = useRef(pathname);
  const background = assetUrl(siteContent.background, true);

  useEffect(() => {
    document.title = `${pageTitles[page] || 'Page not found'} · ${profile.name}`;
    if (previousPath.current !== pathname) (main.current || document.querySelector('[data-home-main]'))?.focus({ preventScroll: true });
    previousPath.current = pathname;
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView({ block: 'start', behavior: 'instant' });
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [page, pathname, hash]);

  if (page === 'home') return children;

  return (
    <div className="anime-dashboard" style={background ? { '--dash-wallpaper': `url(${JSON.stringify(background)})` } : undefined}>
      <button className="dash-skip" type="button" onClick={() => {
        main.current?.focus();
        main.current?.scrollIntoView({ block: 'start' });
      }}>Skip to content</button>
      <header className="dash-header">
        <div className="dash-header-inner">
          <Link className="dash-brand" to={routes.home}>
            <span className="dash-brand-icon"><Flower2 size={19} aria-hidden="true" /></span>
            <span>{profile.shortName}<small>{siteContent.brandSubtitle}</small></span>
          </Link>
          <nav aria-label="Main navigation" className="dash-nav">
            <PageLinks page={page} />
          </nav>
          <div className="dash-tools">
            <button className="dash-icon-button" type="button" onClick={toggleMode} aria-label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="dash-icon-button" type="button" onClick={() => setAppearanceOpen(true)} aria-label="Appearance settings"><Settings2 size={18} /></button>
          </div>
        </div>
      </header>
      <div className="dash-layout">
        <aside className="dash-rail">
          <nav aria-label="Quick access"><PageLinks items={quickLinks} page={page} compact /></nav>
          <Link className="dash-icon-button" to={routes.animations} title="Animations Studio" aria-label="Animations Studio"><Sparkles size={18} /></Link>
        </aside>
        <main id="dashboard-content" className="dash-main" tabIndex={-1} ref={main}>
          {children}
          <footer className="dash-footer">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <div>
              <a href={`${import.meta.env.BASE_URL}${siteContent.links.resources}`}>Resources</a>
              <a href={`${import.meta.env.BASE_URL}${siteContent.links.classic}`}>Classic Hub</a>
              <button type="button" onClick={() => window.scrollTo({ top: 0 })}>Back to top ↑</button>
            </div>
          </footer>
        </main>
      </div>
      <AppearanceSettings isOpen={appearanceOpen} onClose={() => setAppearanceOpen(false)} />
    </div>
  );
}
