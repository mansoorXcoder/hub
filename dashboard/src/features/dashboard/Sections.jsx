import React from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { PlatformIcon } from '../../components/PlatformIcon';
import { ContentLink, PageStatus } from '../../components/PageStatus';
import { useToast } from '../../components/Toast';
import { profileConfig as profile } from '../../data/profile';
import { siteContent } from '../../data/site';
import { pageTitles } from '../../config/routes';
import { getActiveSocials } from '../../data/social';
import { curatedBookmarks, techStream1, techStream2 } from '../../data/techhub';
import { milestoneTicker, portfolioWorks } from '../../data/showcase';
import { downloadCv } from '../credentials/downloadCv';
import { Art } from './ui';

const accounts = getActiveSocials();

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
