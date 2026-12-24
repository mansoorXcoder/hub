import { ContactLinks } from '../../components/ContactLinks';
import React from 'react';
import { Code2, GraduationCap, LayoutGrid, Sparkles } from 'lucide-react';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ProfileSideAnimations } from '../../animations/ProfileSideAnimations';
import { profileConfig as profile } from '../../data/profile';
import { initialProjects } from '../../data/projects';
import { siteContent } from '../../data/site';
import { Art } from './ui';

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
        <div className="dash-bio">
          <h2>Journey & interests</h2>
          <p>{siteContent.portfolio.experience[0]} {siteContent.about.interests}</p>
          <h2>Career objective</h2>
          <p>{siteContent.about.objective}</p>
        </div>
        <ContactLinks />
        <details className="dash-study">
          <summary>Study details</summary>
          <dl>{profile.studyDetails.map(detail => <React.Fragment key={detail.id}><dt>{detail.subtitle} · {detail.badge}</dt><dd>{detail.description}</dd></React.Fragment>)}</dl>
        </details>
      </div>
    </section>
  );
}
