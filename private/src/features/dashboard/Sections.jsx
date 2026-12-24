import React from 'react';
import { ArrowUpRight, Check, Download } from 'lucide-react';
import { ContentLink, PageStatus } from '../../components/PageStatus';
import { siteContent } from '../../data/site';
import { milestoneTicker, portfolioWorks } from '../../data/showcase';
import { resumes } from '../../data/credentials';
import { Art } from './ui';
import './profile.css';

export function PortfolioSection() {
  const featured = portfolioWorks[0];
  const portfolio = siteContent.portfolio;
  return (
    <section id="portfolio" className="dash-panel dash-section dash-portfolio" aria-labelledby="portfolio-title">
      <div className="portfolio-intro">
        <Art name={portfolio.image} eager />
        <div>
          <h1 id="portfolio-title">My Portfolio</h1>
          <p>{portfolio.description}</p>
          <div className="dash-chips" role="group" aria-label="Career interests">
            {portfolio.domains.map(domain => <span key={domain}>{domain}</span>)}
          </div>
          <div className="dash-actions">
            {featured && <ContentLink href={featured.url} className="dash-button dash-primary" target="_blank" rel="noreferrer">
              {featured.actionLabel} <ArrowUpRight size={16} />
            </ContentLink>}
            <ContentLink asset className="dash-button" href={resumes[0].downloadUrl} download>
              <Download size={16} /> Résumé
            </ContentLink>
          </div>
        </div>
        <section className="portfolio-skills">
          <h2>Technical skills</h2>
          <ul>{portfolio.skills.map(skill => <li key={skill}><Check size={16} aria-hidden="true" />{skill}</li>)}</ul>
        </section>
      </div>
      <section className="portfolio-projects">
        <h2>Independent projects</h2>
        {portfolio.experience.map(entry => <p key={entry}>{entry}</p>)}
        {!portfolioWorks.length && <PageStatus />}
        <div className="dash-work-grid">
          {portfolioWorks.map(work => <article key={work.id}>
            <span className="dash-kicker">{work.badge}</span>
            <h3>{work.name}</h3>
            <p>{work.description}</p>
            <small>{work.tech}</small>
            <ContentLink href={work.url} target="_blank" rel="noreferrer">{work.actionLabel}<ArrowUpRight size={14} /></ContentLink>
          </article>)}
        </div>
      </section>
      {portfolio.internships.length > 0 && <section>
        <h2>Internships</h2>
        {portfolio.internships.map(entry => <p key={entry}>{entry}</p>)}
      </section>}
      <div className="dash-chips dash-milestones">{milestoneTicker.map(milestone => <span key={milestone}>{milestone}</span>)}</div>
    </section>
  );
}
