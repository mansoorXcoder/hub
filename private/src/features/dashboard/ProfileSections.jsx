import React from 'react';
import { Code2, GraduationCap, LayoutGrid, Sparkles } from 'lucide-react';
import { ContactLinks } from '../../components/ContactLinks';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ProfileSideAnimations } from '../../animations/ProfileSideAnimations';
import { profileConfig as profile } from '../../data/profile';
import { initialProjects } from '../../data/projects';
import { siteContent } from '../../data/site';
import { Art } from './ui';
import './profile.css';

const facts = [
  [GraduationCap, 'Education', profile.institution],
  [Code2, 'Experience', siteContent.about.experience],
  [LayoutGrid, 'Projects', `${initialProjects.length} published projects`],
  [Sparkles, 'Achievement', siteContent.about.achievement],
];

export function AboutSection() {
  return (
    <section id="about" className="dash-panel dash-section dash-about" aria-labelledby="about-title">
      <figure className="about-portrait">
        <Art name={siteContent.about.image} eager />
        <ProfileSideAnimations />
        <figcaption>
          <ProfileAvatar size="w-11 h-11" />
          <div><strong>{profile.name}</strong><span>{profile.handle}</span></div>
        </figcaption>
      </figure>
      <div className="about-summary">
        <h1 id="about-title">About Me</h1>
        <p>{profile.about}</p>
        <div className="dash-chips">{profile.tagline.split(' | ').map(role => <span key={role}>{role}</span>)}</div>
        <dl className="about-facts">
          {facts.map(([Icon, label, value]) => <div key={label}>
            <dt><Icon size={18} aria-hidden="true" />{label}</dt>
            <dd>{value}</dd>
          </div>)}
        </dl>
      </div>
      <div className="about-story">
        <section>
          <h2>Journey &amp; interests</h2>
          <p>{siteContent.portfolio.experience[0]} {siteContent.about.interests}</p>
        </section>
        <section>
          <h2>Career objective</h2>
          <p>{siteContent.about.objective}</p>
        </section>
      </div>
      <div className="about-links">
        <ContactLinks />
        <details className="dash-study">
          <summary>Study details</summary>
          <dl>{profile.studyDetails.map(detail => <React.Fragment key={detail.id}>
            <dt>{detail.subtitle} · {detail.badge}</dt>
            <dd>{detail.description}</dd>
          </React.Fragment>)}</dl>
        </details>
      </div>
    </section>
  );
}
