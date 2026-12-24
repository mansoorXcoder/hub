import React from 'react';
import { ArrowUpRight, Check, Download } from 'lucide-react';
import { ContentLink, PageStatus } from '../../components/PageStatus';
import { siteContent } from '../../data/site';
import { milestoneTicker, portfolioWorks } from '../../data/showcase';
import { resumes } from '../../data/credentials';
import { Art } from './ui';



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
