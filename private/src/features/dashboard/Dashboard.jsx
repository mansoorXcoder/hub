import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flower2, Moon, Settings2, Sun } from 'lucide-react';
import { PageLinks } from '../../components/HubNavigation';
import { AppearanceSettings } from '../../components/AppearanceSettings';
import { useTheme } from '../../context/ThemeContext';
import { profileConfig as profile } from '../../data/profile';
import { siteContent } from '../../data/site';
import { routes } from '../../config/routes';
import { DashboardContext } from '../../context/DashboardContext';
import { useMotion } from '../../lib/useMotion';
import { useAppearance } from '../welcome/useAppearance';
import { assetUrl } from '../../lib/webUrl';
import './dashboard.css';

export function Dashboard({ page, children }) {
  const { mode, toggleMode } = useTheme();
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const main = useRef(null);
  const { wallpaper, preferences, style } = useAppearance();
  const [imageTool, setImageTool] = useState('');
  const { motion, visible } = useMotion(preferences.animations);
  const background = assetUrl(siteContent.background, true) || wallpaper.src;

  return (
    <div className="anime-dashboard" data-motion={preferences.animations ? 'on' : 'off'}
      style={{ ...style, '--dash-wallpaper': `url(${JSON.stringify(background)})` }}>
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
        <main id="dashboard-content" className="dash-main" tabIndex={-1} ref={main}>
          <DashboardContext.Provider value={{ motion: motion && visible && !appearanceOpen, imageTool, setImageTool }}>
            {children}
          </DashboardContext.Provider>
          <footer className="dash-footer">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <div>
              <button type="button" onClick={() => window.scrollTo({ top: 0 })}>Back to top ↑</button>
            </div>
          </footer>
        </main>
      </div>
      <AppearanceSettings isOpen={appearanceOpen} onClose={() => setAppearanceOpen(false)}>
        {page === 'connections' && <div className="dash-actions" role="group" aria-label="Connections images">
          {['Wallpaper', 'Artwork'].map(label => (
            <button type="button" className="dash-button" key={label} onClick={() => {
              setAppearanceOpen(false);
              setImageTool(label.toLowerCase());
            }}>{label}</button>
          ))}
        </div>}
      </AppearanceSettings>
    </div>
  );
}
