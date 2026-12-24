import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { PlatformIcon } from '../../components/PlatformIcon';
import { ContentLink, PageStatus } from '../../components/PageStatus';
import { useToast } from '../../components/Toast';
import { profileConfig as profile } from '../../data/profile';
import { siteContent } from '../../data/site';
import { pageTitles } from '../../config/routes';
import { getActiveSocials } from '../../data/social';
import { curatedBookmarks, technologies } from '../../data/techhub';
import { milestoneTicker, portfolioWorks } from '../../data/showcase';
import { resumes } from '../../data/credentials';
import { matches, uniqueConnections } from '../../lib/catalog';
import { Art, Filters, Search } from './ui';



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
          <div className="dash-actions">{featured && <ContentLink href={featured.url} className="dash-button dash-primary" target="_blank" rel="noreferrer">{featured.actionLabel} <ArrowUpRight size={16} /></ContentLink>}<ContentLink asset className="dash-button" href={resumes[0].textUrl} download={resumes[0].textName}><Download size={16} /> Résumé</ContentLink></div>
        </div>
        <div className="dash-picture-stack" aria-hidden="true">{siteContent.portfolio.landscapes.map(name => <Art key={name} name={name} alt="" />)}</div>
      </div>
      <div className="dash-bio">
        <h2>Career interests</h2>
        <div className="dash-chips">{siteContent.portfolio.domains.map(domain => <span key={domain}>{domain}</span>)}</div>
        <h2>Independent projects</h2>
        {siteContent.portfolio.experience.map(entry => <p key={entry}>{entry}</p>)}
        {siteContent.portfolio.internships.length > 0 && <h2>Internships</h2>}
        {siteContent.portfolio.internships.map(entry => <p key={entry}>{entry}</p>)}
      </div>
      {!portfolioWorks.length && <PageStatus />}
      <div className="dash-work-grid">
        {portfolioWorks.map(work => <article key={work.id}>
          <span className="dash-kicker">{work.badge}</span><h3>{work.name}</h3><p>{work.description}</p><small>{work.tech}</small>
          <ContentLink href={work.url} target="_blank" rel="noreferrer">{work.actionLabel}<ArrowUpRight size={14} /></ContentLink>
        </article>)}
      </div>
      <div className="dash-chips dash-milestones">{milestoneTicker.map(milestone => <span key={milestone}>{milestone}</span>)}</div>
    </section>
  );
}

const categories = { social: 'Social', gaming: 'Gaming', developer: 'Developer', learning: 'Learning' };
const connections = uniqueConnections([
  ...getActiveSocials().map(account => ({ ...account, group: categories[account.category] })),
  ...curatedBookmarks,
]);
const options = ['All', ...new Set(connections.map(item => item.group))];

export function NetworkSection() {
  const { showToast } = useToast();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const visible = connections.filter(item => (filter === 'All' || item.group === filter) &&
    matches(query, item.platform, item.title, item.username, item.description, item.group));
  const groups = [
    { id: 'social', label: siteContent.connections.groups.social, items: visible.filter(item => item.category === 'social') },
    { id: 'gaming', label: siteContent.connections.groups.gaming, items: visible.filter(item => item.category === 'gaming') },
    { id: 'tech-hub', label: siteContent.connections.groups.tech, items: visible.filter(item => !['social', 'gaming'].includes(item.category)) },
  ].filter(group => group.items.length);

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
      <div className="dash-section-header">
        <Search label="Search connections" value={query} onChange={setQuery} />
        <Filters label="Connection categories" options={options} value={filter} onChange={setFilter} />
      </div>
      {!visible.length && <PageStatus description="No matching connections." />}
      <div className="dash-network dash-connections">
        <Art name={siteContent.connections.image} className="dash-section-art" />
        {groups.map(group => <section key={group.id} id={group.id} aria-labelledby={group.id + '-title'}>
          <h2 className="dash-network-title" id={group.id + '-title'}>{group.label}</h2>
          <div className="dash-network-grid">
            {group.items.map(account => <article key={account.id} className="dash-account">
              <ContentLink href={account.profileUrl || account.url} mail target={account.id === 'email' ? undefined : '_blank'} rel="noreferrer" title={account.subtext || account.description}>
                <PlatformIcon name={account.id} className="dash-platform-icon" />
                <strong>{account.platform || account.title}</strong><small>{account.username || account.description}</small>
              </ContentLink>
              {['freefire', 'email'].includes(account.id) && account.copyValue && <button className="dash-copy" type="button" onClick={() => copy(account)} aria-label={`Copy ${account.platform}`}><Copy size={14} /></button>}
            </article>)}
          </div>
          {group.id === 'tech-hub' && !query && <details className="dash-study"><summary>More technologies</summary><div className="dash-chips">{technologies.map(label => <span key={label}>{label}</span>)}</div></details>}
        </section>)}
      </div>
    </section>
  );
}
