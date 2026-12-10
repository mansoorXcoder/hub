import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Code2, GraduationCap, LayoutGrid, Sparkles } from 'lucide-react';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { PlatformIcon } from '../../components/PlatformIcon';
import { ContentLink } from '../../components/PageStatus';
import { ProfileSideAnimations } from '../../animations';
import { profileConfig as profile } from '../../data/profile';
import { initialProjects } from '../../data/projects';
import { getActiveSocials } from '../../data/social';
import { siteContent } from '../../data/site';
import { routes } from '../../config/routes';
import { Art } from './ui';

const topSocials = getActiveSocials().filter(({ id }) => siteContent.home.quickAccounts.includes(id));
const featured = initialProjects.find(project => project.id === siteContent.home.featuredProjectId) || initialProjects[0];

export function HomeSection() {
  return (
    <section id="home" className="dash-hero" aria-labelledby="home-title">
      <Art name={siteContent.home.image} className="dash-hero-art" eager />
      <div className="dash-intro dash-panel">
        <div className="dash-bento-decoration" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="dash-status"><i />{profile.status.label}</div>
        <h1 id="home-title"><span>{siteContent.home.greeting}</span>{profile.name}</h1>
        <p className="dash-tagline">{profile.tagline}</p>
        <p className="dash-intro-bio">{profile.aboutWireframe}</p>
        <div className="dash-actions">
          <Link className="dash-button dash-primary" to={routes.projects}>Explore Projects <ArrowUpRight size={16} /></Link>
          <Link className="dash-button" to={routes.about}>About Me <ArrowDown size={15} /></Link>
        </div>
        {featured && <ContentLink className="dash-featured" href={featured.demoUrl || featured.githubUrl} target="_blank" rel="noreferrer">
          <Art name="canal" alt="" />
          <span><small>Featured project</small><strong>{featured.name}</strong></span>
          <ArrowUpRight size={18} />
        </ContentLink>}
      </div>
      <div className="dash-hero-bar dash-panel">
        <div className="dash-hero-links">
          {topSocials.map(account => <ContentLink className="dash-icon-button" key={account.id} href={account.profileUrl} target="_blank" rel="noreferrer" aria-label={account.platform}><PlatformIcon name={account.id} className="dash-social-icon" /></ContentLink>)}
          <Link className="dash-icon-button" to={routes.animations} title="Animations Studio" aria-label="Animations Studio"><Sparkles size={18} /></Link>
        </div>
        <span className="dash-handle">{profile.handle}</span>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="dash-panel dash-section dash-about" aria-labelledby="about-title">
      <Art name={siteContent.about.image} className="dash-section-art" />
      <div className="dash-about-copy">
        <div className="dash-profile-line relative"><ProfileSideAnimations /><ProfileAvatar size="w-10 h-10" /><span>{profile.handle}</span></div>
        <h1 id="about-title">About Me</h1>
        <p>{profile.about}</p>
        <div className="dash-chips">{profile.tagline.split(' | ').map(role => <span key={role}>{role}</span>)}</div>
        <div className="dash-facts">
          {[
            [GraduationCap, 'Education', profile.institution],
            [Code2, 'Experience', siteContent.about.experience],
            [LayoutGrid, 'Projects', `${initialProjects.length} published projects`],
            [Sparkles, 'Achievement', siteContent.about.achievement],
          ].map(([Icon, label, value]) => <div key={label}><Icon size={18} /><strong>{label}</strong><span>{value}</span></div>)}
        </div>
        <details className="dash-study">
          <summary>Study details</summary>
          <dl>{profile.studyDetails.map(detail => <React.Fragment key={detail.id}><dt>{detail.subtitle} · {detail.badge}</dt><dd>{detail.description}</dd></React.Fragment>)}</dl>
        </details>
      </div>
    </section>
  );
}
