import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Award, Check, ChevronLeft, ChevronRight, Copy, Download, FileText, MapPin, Send } from 'lucide-react';
import { PlatformIcon } from '../../components/PlatformIcon';
import { useToast } from '../../components/Toast';
import { profileConfig as profile } from '../../data/profile';
import { getActiveSocials } from '../../data/social';
import { curatedBookmarks, techStream1, techStream2 } from '../../data/techhub';
import { cvContent, cvFileName, milestoneTicker, portfolioWorks } from '../../data/showcase';
import { certificates, roleResumes } from '../../data/credentials';
import { contactDraft } from './contactDraft.js';
import { externalUrl } from '../../lib/webUrl';
import { Art, Filters } from './ui';

const skills = ['Python, JavaScript, Java & C', 'React & Tailwind CSS', 'Machine learning & NLP', 'Prompt engineering'];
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
  return (
    <section id="portfolio" className="dash-panel dash-section" aria-labelledby="portfolio-title">
      <div className="dash-portfolio">
        <Art name="evening-portrait" className="dash-section-art" alt="Anime developer watching the sunset from a wooden overlook" />
        <div>
          <h2 id="portfolio-title">My Portfolio</h2>
          <p>{profile.role} building across web development, AI and data science.</p>
          <ul className="dash-skills">{skills.map(skill => <li key={skill}><Check size={16} />{skill}</li>)}</ul>
          <div className="dash-actions"><a href={externalUrl(portfolioWorks[0].url)} className="dash-button dash-primary" target="_blank" rel="noreferrer">Launch PE Lab <ArrowUpRight size={16} /></a><button className="dash-button" type="button" onClick={downloadCv}><Download size={16} /> Résumé</button></div>
        </div>
        <div className="dash-picture-stack" aria-hidden="true"><Art name="canal" /><Art name="torii" /></div>
      </div>
      <div className="dash-work-grid">
        {portfolioWorks.map(work => <article key={work.id}>
          <span className="dash-kicker">{work.badge}</span><h3>{work.name}</h3><p>{work.description}</p><small>{work.tech}</small>
          <a href={externalUrl(work.url)} target="_blank" rel="noreferrer">{work.actionLabel}<ArrowUpRight size={14} /></a>
        </article>)}
      </div>
      <div className="dash-chips dash-milestones">{[...new Set(milestoneTicker)].map(milestone => <span key={milestone}>{milestone}</span>)}</div>
    </section>
  );
}

export function CredentialsSection() {
  const [filter, setFilter] = useState('All');
  const [showResume, setShowResume] = useState(false);
  const [edges, setEdges] = useState({ previous: false, next: false });
  const rail = useRef(null);
  const entries = [
    { id: 'resume', title: 'Professional Résumé', organization: profile.name, category: 'Résumé', description: 'Education, technologies and current work.' },
    { id: 'education', title: 'B.Tech in AI & Data Science', organization: profile.institution, category: 'Education', description: profile.year },
    ...roleResumes,
    ...certificates.map(entry => ({ ...entry, category: 'Certificates' })),
  ].filter(entry => filter === 'All' || entry.category === filter);

  useEffect(() => {
    const element = rail.current;
    const updateEdges = () => setEdges({ previous: element.scrollLeft > 1, next: element.scrollLeft + element.clientWidth < element.scrollWidth - 1 });
    element.scrollLeft = 0;
    updateEdges();
    element.addEventListener('scroll', updateEdges, { passive: true });
    const observer = new ResizeObserver(updateEdges);
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.removeEventListener('scroll', updateEdges);
    };
  }, [filter]);

  function move(direction) {
    const card = rail.current.firstElementChild;
    if (card) rail.current.scrollBy({ left: direction * (card.offsetWidth + 14) });
  }

  return (
    <section id="credentials" className="dash-panel dash-section" aria-labelledby="credentials-title">
      <div className="dash-section-header">
        <div><h2 id="credentials-title">Certificates & Résumé</h2><p>Education and professional documents.</p></div>
        <Filters label="Credential category" options={['All', 'Certificates', 'Résumé', 'Education']} value={filter} onChange={setFilter} />
      </div>
      <div className="dash-carousel">
        <button className="dash-icon-button dash-bordered" type="button" aria-label="Previous credential" disabled={!edges.previous} onClick={() => move(-1)}><ChevronLeft size={19} /></button>
        <div className="dash-credential-track" ref={rail} aria-label="Credentials">
          {entries.map(entry => <article className="dash-credential" key={entry.id}>
            <div className="dash-credential-decoration">{entry.logo ? <img src={entry.logo} alt={`${entry.organization} logo`} width="30" height="30" /> : <Award size={25} />}<span>{entry.category}</span></div>
            <h3>{entry.title}</h3><strong>{entry.organization}</strong>{entry.description && <p>{entry.description}</p>}
            {entry.id === 'resume' && <div className="dash-actions">
              <button type="button" className="dash-button" aria-expanded={showResume} onClick={() => setShowResume(!showResume)}><FileText size={15} /> {showResume ? 'Hide' : 'View'}</button>
              <button type="button" className="dash-button" onClick={downloadCv}><Download size={15} /> Download</button>
            </div>}
            {(entry.viewUrl || entry.downloadUrl) && <div className="dash-actions">
              {entry.viewUrl && <a className="dash-button" href={entry.viewUrl} target="_blank" rel="noreferrer">View <ArrowUpRight size={15} /></a>}
              {entry.downloadUrl && <a className="dash-button" href={entry.downloadUrl} download={entry.downloadName || (entry.category === 'Résumé' ? entry.id + '.txt' : true)}><Download size={15} /> Download</a>}
            </div>}
          </article>)}
          {!entries.length && <p className="dash-empty" role="status">No certificates have been published yet.</p>}
        </div>
        <button className="dash-icon-button dash-bordered" type="button" aria-label="Next credential" disabled={!edges.next} onClick={() => move(1)}><ChevronRight size={19} /></button>
      </div>
      {showResume && ['All', 'Résumé'].includes(filter) && <pre className="dash-resume">{cvContent}</pre>}
    </section>
  );
}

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
    <section id="social" className="dash-panel dash-section" aria-labelledby="social-title">
      <div className="dash-section-header"><div><h2 id="social-title">Social, Gaming & Tech</h2><p>{profile.socialIntro}</p></div></div>
      <div className="dash-network">
        <Art name="coastal-portrait" className="dash-section-art" alt="Anime developer above a sunny seaside town" />
        <div>
          <h3 className="dash-network-title">Social & gaming</h3>
          <div className="dash-network-grid">
            {accounts.map(account => <article key={account.id} className="dash-account">
              <a href={externalUrl(account.profileUrl, true)} target={account.id === 'email' ? undefined : '_blank'} rel="noreferrer" title={account.subtext}>
                <PlatformIcon name={account.id} className="dash-platform-icon" /><strong>{account.platform}</strong><small>{account.username}</small>
              </a>
              {['freefire', 'email'].includes(account.id) && <button className="dash-copy" type="button" onClick={() => copy(account)} aria-label={`Copy ${account.platform}`}><Copy size={14} /></button>}
            </article>)}
          </div>
        </div>
        <div id="tech-hub">
          <h3 className="dash-network-title">Tech Hub</h3>
          <div className="dash-network-grid">
            {curatedBookmarks.map(bookmark => <a className="dash-account" key={bookmark.id} href={externalUrl(bookmark.url)} target="_blank" rel="noreferrer">
              <PlatformIcon name={bookmark.id} className="dash-platform-icon" />
              <strong>{bookmark.title}</strong><small>{bookmark.description}</small>
            </a>)}
          </div>
          <details className="dash-study"><summary>More technologies</summary><div className="dash-chips">{techLabels.map(label => <span key={label}>{label}</span>)}</div></details>
        </div>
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
      <Art name="railway" className="dash-contact-left" alt="Spring railway crossing framed by cherry blossoms" />
      <div className="dash-contact-content">
        <h2 id="contact-title">Get in Touch</h2>
        <p>Have a project in mind or want to say hello?</p>
        <div className="dash-chips"><span><MapPin size={15} /> {profile.location}</span><span><i />{profile.status.label}</span></div>
        <a className="dash-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <form className="dash-form" onSubmit={openDraft}>
          <div className="dash-form-pair"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
          <label>Subject<input name="subject" required /></label>
          <label>Message<textarea name="message" rows="3" required /></label>
          <button className="dash-button dash-primary" type="submit"><Send size={16} /> Open Email Draft</button>
        </form>
      </div>
      <Art name="torii" className="dash-contact-right" alt="Pink blossoms framing a lakeside torii at sunset" />
    </section>
  );
}
