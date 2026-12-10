import React, { useState } from 'react';
import { ArrowUpRight, Award, Check, Copy, Download, FileText, MapPin, Send } from 'lucide-react';
import { PlatformIcon } from '../../components/PlatformIcon';
import { ContentLink, PageStatus, SafeImage } from '../../components/PageStatus';
import { useToast } from '../../components/Toast';
import { profileConfig as profile } from '../../data/profile';
import { siteContent } from '../../data/site';
import { pageTitles } from '../../config/routes';
import { getActiveSocials } from '../../data/social';
import { curatedBookmarks, techStream1, techStream2 } from '../../data/techhub';
import { cvContent, cvFileName, milestoneTicker, portfolioWorks } from '../../data/showcase';
import { certificates, roleResumes } from '../../data/credentials';
import { contactDraft } from './contactDraft.js';
import { Art, Filters } from './ui';
import { Carousel } from './Carousel';

const accounts = getActiveSocials();

function downloadCv() {
  const url = URL.createObjectURL(new Blob([cvContent], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = cvFileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function PortfolioSection() {
  const featured = portfolioWorks[0];
  return (
    <section id="portfolio" className="dash-panel dash-section" aria-labelledby="portfolio-title">
      <div className="dash-portfolio">
        <Art name={siteContent.portfolio.image} className="dash-section-art" />
        <div>
          <h1 id="portfolio-title">My Portfolio</h1>
          <p>{siteContent.portfolio.description}</p>
          <ul className="dash-skills">{siteContent.portfolio.skills.map(skill => <li key={skill}><Check size={16} />{skill}</li>)}</ul>
          <div className="dash-actions">{featured && <ContentLink href={featured.url} className="dash-button dash-primary" target="_blank" rel="noreferrer">{featured.actionLabel} <ArrowUpRight size={16} /></ContentLink>}<button className="dash-button" type="button" onClick={downloadCv}><Download size={16} /> Résumé</button></div>
        </div>
        <div className="dash-picture-stack" aria-hidden="true">{siteContent.portfolio.landscapes.map(name => <Art key={name} name={name} alt="" />)}</div>
      </div>
      {!portfolioWorks.length && <PageStatus />}
      <div className="dash-work-grid">
        {portfolioWorks.map(work => <article key={work.id}>
          <span className="dash-kicker">{work.badge}</span><h3>{work.name}</h3><p>{work.description}</p><small>{work.tech}</small>
          <ContentLink href={work.url} target="_blank" rel="noreferrer">{work.actionLabel}<ArrowUpRight size={14} /></ContentLink>
        </article>)}
      </div>
      <div className="dash-chips dash-milestones">{[...new Set(milestoneTicker)].map(milestone => <span key={milestone}>{milestone}</span>)}</div>
    </section>
  );
}

const education = {
  id: 'education',
  ...siteContent.credentials.education,
  organization: profile.institution,
  category: 'Education',
  description: profile.year,
};
const generalResume = {
  id: 'resume',
  ...siteContent.credentials.generalResume,
  organization: profile.name,
  category: 'Résumé',
};
const certificateEntries = certificates.map(entry => ({ ...entry, category: 'Certificates' }));
const resumeEntries = [generalResume, ...roleResumes];

export function CredentialsSection({ page }) {
  const isResumePage = page === 'resumes';
  const [filter, setFilter] = useState(certificateEntries.length ? 'Certificates' : 'Education');
  const [showResume, setShowResume] = useState(false);
  const entries = isResumePage ? resumeEntries : filter === 'Education' ? [education] : certificateEntries;
  const title = isResumePage ? pageTitles.resumes : pageTitles.credentials;

  return (
    <section id={page} className="dash-panel dash-section" aria-labelledby="credentials-title">
      <div className="dash-section-header">
        <div><h1 id="credentials-title">{title}</h1><p>{isResumePage ? siteContent.credentials.resumeDescription : siteContent.credentials.certificateDescription}</p></div>
        {!isResumePage && <Filters label="Credential category" options={['Certificates', 'Education']} value={filter} onChange={setFilter} />}
      </div>
      {entries.length ? (
        <Carousel label={title} itemLabel="credential" resetKey={isResumePage ? page : filter}>
          {entries.map(entry => <article className="dash-credential" key={entry.id}>
            <div className="dash-credential-decoration">
              {entry.logo ? <SafeImage src={entry.logo} alt={entry.organization + ' logo'} width="30" height="30" /> : <Award size={25} />}
              <span>{entry.category}</span>
            </div>
            <h3>{entry.title}</h3><strong>{entry.organization}</strong>{entry.description && <p>{entry.description}</p>}
            {entry.id === 'resume' && <div className="dash-actions">
              <button type="button" className="dash-button" aria-expanded={showResume} onClick={() => setShowResume(!showResume)}><FileText size={15} /> {showResume ? 'Hide' : 'View'}</button>
              <button type="button" className="dash-button" onClick={downloadCv}><Download size={15} /> Download</button>
            </div>}
            {(entry.viewUrl || entry.downloadUrl) && <div className="dash-actions">
              {entry.viewUrl && <ContentLink asset className="dash-button" href={entry.viewUrl} target="_blank" rel="noreferrer">View <ArrowUpRight size={15} /></ContentLink>}
              {entry.downloadUrl && <ContentLink asset className="dash-button" href={entry.downloadUrl} download={entry.downloadName || (isResumePage ? entry.id + '.txt' : true)}><Download size={15} /> Download</ContentLink>}
            </div>}
          </article>)}
        </Carousel>
      ) : <PageStatus type="soon" description="No certificates have been published yet." />}
      {isResumePage && showResume && <pre className="dash-resume">{cvContent}</pre>}
    </section>
  );
}

const connectionGroups = [
  { id: 'social', label: siteContent.connections.groups.social, items: accounts.filter(account => account.category !== 'gaming') },
  { id: 'gaming', label: siteContent.connections.groups.gaming, items: accounts.filter(account => account.category === 'gaming') },
  { id: 'tech-hub', label: siteContent.connections.groups.tech, items: curatedBookmarks },
];

export function NetworkSection() {
  const { showToast } = useToast();
  const techLabels = [...new Set([...techStream1, ...techStream2])];

  async function copy(account) {
    try {
      await navigator.clipboard.writeText(account.copyValue);
      showToast(`Copied ${account.platform}.`, 'copy');
    } catch {
      showToast(`Copy unavailable. ${account.platform}: ${account.copyValue}`, 'info');
    }
  }

  return (
    <section id="connections" className="dash-panel dash-section" aria-labelledby="connections-title">
      <div className="dash-section-header"><div><h1 id="connections-title">{pageTitles.connections}</h1><p>{profile.socialIntro}</p></div></div>
      <div className="dash-network dash-connections">
        <Art name={siteContent.connections.image} className="dash-section-art" />
        {connectionGroups.map(group => <section key={group.id} id={group.id} aria-labelledby={group.id + '-title'}>
          <h2 className="dash-network-title" id={group.id + '-title'}>{group.label}</h2>
          {group.items.length ? <div className="dash-network-grid">
            {group.items.map(account => <article key={account.id} className="dash-account">
              <ContentLink href={account.profileUrl || account.url} mail target={account.id === 'email' ? undefined : '_blank'} rel="noreferrer" title={account.subtext}>
                <PlatformIcon name={account.id} className="dash-platform-icon" />
                <strong>{account.platform || account.title}</strong><small>{account.username || account.description}</small>
              </ContentLink>
              {['freefire', 'email'].includes(account.id) && account.copyValue && <button className="dash-copy" type="button" onClick={() => copy(account)} aria-label={`Copy ${account.platform}`}><Copy size={14} /></button>}
            </article>)}
          </div> : <PageStatus />}
          {group.id === 'tech-hub' && techLabels.length > 0 && <details className="dash-study"><summary>More technologies</summary><div className="dash-chips">{techLabels.map(label => <span key={label}>{label}</span>)}</div></details>}
        </section>)}
      </div>
    </section>
  );
}

export function ContactSection() {
  function openDraft(event) {
    event.preventDefault();
    window.location.href = contactDraft(profile.email, new FormData(event.currentTarget));
  }

  return (
    <section id="contact" className="dash-panel dash-section dash-contact" aria-labelledby="contact-title">
      <Art name={siteContent.contact.images[0]} className="dash-contact-left" />
      <div className="dash-contact-content">
        <h1 id="contact-title">Get in Touch</h1>
        <p>{siteContent.contact.description}</p>
        <div className="dash-chips"><span><MapPin size={15} /> {profile.location}</span><span><i />{profile.status.label}</span></div>
        <a className="dash-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <form className="dash-form" onSubmit={openDraft}>
          <div className="dash-form-pair"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
          <label>Subject<input name="subject" required /></label>
          <label>Message<textarea name="message" rows="3" required /></label>
          <button className="dash-button dash-primary" type="submit"><Send size={16} /> Open Email Draft</button>
        </form>
      </div>
      <Art name={siteContent.contact.images[1]} className="dash-contact-right" />
    </section>
  );
}
