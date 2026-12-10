import React, { useEffect, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, Flower2, GraduationCap, Home, LayoutGrid, Mail, Moon, Settings2, Share2, Sparkles, Sun, UserRound } from 'lucide-react';
import { AppearanceSettings } from '../../components/AppearanceSettings';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { PlatformIcon } from '../../components/PlatformIcon';
import { ProfileSideAnimations } from '../../animations';
import { useTheme } from '../../context/ThemeContext';
import { profileConfig as profile } from '../../data/profile';
import { initialProjects } from '../../data/projects';
import { getActiveSocials } from '../../data/social';
import { routes } from '../../config/routes';
import { externalUrl } from '../../lib/webUrl';
import { ProjectsSection } from './ProjectsSection';
import { ContactSection, CredentialsSection, NetworkSection, PortfolioSection } from './Sections';
import { Art } from './ui';
import './dashboard.css';

const sections = [
  ['/', 'home', 'Home', Home],
  [routes.about, 'about', 'About', UserRound],
  [routes.projects, 'projects', 'Projects', LayoutGrid],
  [routes.showcase, 'portfolio', 'Portfolio', BriefcaseBusiness],
  [routes.credentials, 'credentials', 'Credentials', GraduationCap],
  [routes.social, 'social', 'Social & Gaming', Share2],
  [routes.techhub, 'tech-hub', 'Tech Hub', Code2],
  [routes.contact, 'contact', 'Contact', Mail],
];
const quickLinks = sections.filter(([, id]) => ['home', 'about', 'projects', 'social', 'contact'].includes(id));
const topSocials = getActiveSocials().filter(({ id }) => ['github', 'linkedin', 'instagram', 'leetcode'].includes(id));
const featured = initialProjects[0];

function SectionLinks({ links, active, compact = false }) {
  return links.map(([path, id, label, Icon]) => (
    <Link key={path} to={path} aria-current={active === id ? 'location' : undefined} aria-label={compact ? label : undefined} title={compact ? label : undefined}>
      {compact ? <Icon size={18} aria-hidden="true" /> : label}
    </Link>
  ));
}

export function Dashboard() {
  const { mode, toggleMode } = useTheme();
  const { pathname, key } = useLocation();
  const matchedSection = sections.find(([path]) => path === pathname.replace(/\/$/, '') || (path === '/' && pathname === '/'));
  const destination = matchedSection?.[1] ?? 'home';
  const [active, setActive] = useState(destination);
  const [appearanceOpen, setAppearanceOpen] = useState(false);

  useEffect(() => {
    if (destination === 'home') {
      window.scrollTo({ top: 0, left: 0 });
    } else {
      document.getElementById(destination)?.scrollIntoView({ block: 'start' });
    }
    let frame;
    const updateActive = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const threshold = Math.min(window.innerHeight * 0.32, 240);
        const targets = sections.map(([, id]) => [id, document.getElementById(id)?.getBoundingClientRect().top ?? Infinity]);
        const within = targets.filter(([, top]) => top <= threshold);
        const last = within.at(-1);
        const aligned = within.find(([id, top]) => id === destination && Math.abs(top - last?.[1]) < 2);
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        setActive(atBottom ? 'contact' : (aligned ?? last)?.[0] ?? 'home');
      });
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [destination, key]);

  if (!matchedSection) return <Navigate to={routes.home} replace />;

  return (
    <div className="anime-dashboard">
      <button className="dash-skip" onClick={() => {
        const main = document.getElementById('dashboard-content');
        main.focus();
        main.scrollIntoView({ block: 'start' });
      }}>Skip to content</button>
      <header className="dash-header">
        <div className="dash-header-inner">
          <Link className="dash-brand" to="/">
            <span className="dash-brand-icon"><Flower2 size={19} aria-hidden="true" /></span>
            <span>{profile.shortName}<small>Personal Digital Hub</small></span>
          </Link>
          <nav aria-label="Main navigation" className="dash-nav">
            <SectionLinks links={sections} active={active} />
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
          <nav aria-label="Quick access"><SectionLinks links={quickLinks} active={active} compact /></nav>
          <Link className="dash-icon-button" to={routes.animations} title="Animations Studio" aria-label="Animations Studio"><Sparkles size={18} /></Link>
        </aside>
        <main id="dashboard-content" className="dash-main" tabIndex={-1}>
          <section id="home" className="dash-hero" aria-labelledby="home-title">
            <Art name="station-portrait" className="dash-hero-art" alt="Anime developer with teal headphones working at a spring railway station" eager />
            <div className="dash-intro dash-panel">
              <div className="dash-bento-decoration" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="dash-status"><i />{profile.status.label}</div>
              <h1 id="home-title"><span>Hello, I’m</span>{profile.name}</h1>
              <p className="dash-tagline">{profile.tagline}</p>
              <p className="dash-intro-bio">{profile.aboutWireframe}</p>
              <div className="dash-actions">
                <Link className="dash-button dash-primary" to={routes.projects}>Explore Projects <ArrowUpRight size={16} /></Link>
                <Link className="dash-button" to={routes.about}>About Me <ArrowDown size={15} /></Link>
              </div>
              <a className="dash-featured" href={externalUrl(featured.demoUrl)} target="_blank" rel="noreferrer">
                <Art name="canal" alt="" />
                <span><small>Featured project</small><strong>{featured.name}</strong></span>
                <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="dash-hero-bar dash-panel">
              <div className="dash-hero-links">
                {topSocials.map(account => <a className="dash-icon-button" key={account.id} href={externalUrl(account.profileUrl)} target="_blank" rel="noreferrer" aria-label={account.platform}><PlatformIcon name={account.id} className="dash-social-icon" /></a>)}
                <Link className="dash-icon-button" to={routes.animations} title="Animations Studio" aria-label="Animations Studio"><Sparkles size={18} /></Link>
              </div>
              <span className="dash-handle">{profile.handle}</span>
            </div>
          </section>

          <section id="about" className="dash-panel dash-section dash-about" aria-labelledby="about-title">
            <Art name="coastal-portrait" className="dash-section-art" alt="Anime developer overlooking a coastal town under a blue sky" />
            <div className="dash-about-copy">
              <div className="dash-profile-line relative"><ProfileSideAnimations /><ProfileAvatar size="w-10 h-10" /><span>{profile.handle}</span></div>
              <h2 id="about-title">About Me</h2>
              <p>{profile.about}</p>
              <div className="dash-chips">{profile.tagline.split(' | ').map(role => <span key={role}>{role}</span>)}</div>
              <div className="dash-facts">
                {[
                  [GraduationCap, 'Education', profile.institution],
                  [Code2, 'Experience', 'Web development and machine learning'],
                  [LayoutGrid, 'Projects', `${initialProjects.length} published projects`],
                  [Sparkles, 'Achievement', 'Creator of Prompt Engineering Lab'],
                ].map(([Icon, label, value]) => <div key={label}><Icon size={18} /><strong>{label}</strong><span>{value}</span></div>)}
              </div>
              <details className="dash-study">
                <summary>Study details</summary>
                <dl>{profile.studyDetails.map(detail => <React.Fragment key={detail.id}><dt>{detail.subtitle} · {detail.badge}</dt><dd>{detail.description}</dd></React.Fragment>)}</dl>
              </details>
            </div>
          </section>

          <ProjectsSection />
          <PortfolioSection />
          <CredentialsSection />
          <NetworkSection />
          <ContactSection />
          <footer className="dash-footer">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <div><a href={`${import.meta.env.BASE_URL}pages/resources/`}>Resources</a><a href={`${import.meta.env.BASE_URL}classic.html`}>Classic Hub</a><Link to={routes.animations}>Animations Studio</Link><Link to="/">Back to top ↑</Link></div>
          </footer>
        </main>
      </div>
      <AppearanceSettings isOpen={appearanceOpen} onClose={() => setAppearanceOpen(false)} />
    </div>
  );
}
