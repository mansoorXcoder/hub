import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ContentLink, PageStatus } from '../../components/PageStatus';
import { siteContent } from '../../data/site';
import { Carousel } from './Carousel';
import { PlatformIcon } from '../../components/PlatformIcon';
import { defaultGithubUrl, initialProjects, projectCategories } from '../../data/projects';
import { localProjects } from '../projects/projectStore';
import { matches } from '../../lib/catalog';
import { Art, Filters, Search } from './ui';

const categories = ['All', ...projectCategories];
const categoryOf = project => projectCategories.includes(project.category) ? project.category : 'Other';

function ProjectCollection({ view, resetKey, children }) {
  if (view === 'Carousel') {
    return <Carousel autoScroll label="Projects" itemLabel="project" resetKey={resetKey}>{children}</Carousel>;
  }
  return <div className="dash-projects" data-view={view}>{children}</div>;
}

export function ProjectsSection() {
  const [customProjects] = useState(localProjects.read);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [view, setView] = useState('Carousel');
  const visible = [...customProjects, ...initialProjects].filter(project =>
    (filter === 'All' || filter === categoryOf(project)) &&
    matches(query, project.name, project.description, project.details, project.tech, project.status, project.category, project.type));

  return (
    <section id="projects" className="dash-panel dash-section" aria-labelledby="project-title">
      <div className="dash-section-header">
        <div><h1 id="project-title">My Projects</h1><p>{siteContent.projects.description}</p></div>
        <div className="dash-actions">
          <Filters label="Project categories" options={categories} value={filter} onChange={setFilter} />
        </div>
      </div>
      <div className="dash-section-header">
        <Search label="Search projects" value={query} onChange={setQuery} />
        <Filters label="Project layout" options={['Grid', 'List', 'Carousel']} value={view} onChange={setView} />
      </div>
      {visible.length ? <ProjectCollection view={view} resetKey={filter + ':' + query}>
        {visible.map(project => {
          const category = categoryOf(project);
          const demo = project.demoUrl;
          const repository = project.repositoryPublic !== false && project.githubUrl;
          const github = repository || defaultGithubUrl;
          return <article className="dash-project" key={project.id}>
            <div className="dash-project-image"><Art name={siteContent.projects.thumbnails[category]} src={project.image} alt={project.imageAlt ?? ''} /><span>{category}</span></div>
            <div className="dash-project-body">
              <h3>{project.name}</h3>
              <small>{[project.type, project.status].filter(Boolean).join(' · ')}</small>
              <p>{project.description}</p>
              <details className="dash-study">
                <summary>Project details</summary>
                {project.details && <p>{project.details}</p>}
                <p>{project.tag || category}</p>
                {project.tech && <strong>{project.tech}</strong>}
              </details>
              <div className="dash-project-links">
                {github && <ContentLink href={github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.name}`}><PlatformIcon name="github" className="dash-social-icon" /> {repository ? 'Repository' : 'GitHub profile'}</ContentLink>}
                {demo && <ContentLink href={demo} target="_blank" rel="noreferrer" aria-label={`Open demo for ${project.name}`}>{project.demoLabel || 'Live demo'} <ArrowUpRight size={15} /></ContentLink>}
              </div>
            </div>
          </article>;
        })}
      </ProjectCollection> : <PageStatus description="No matching projects." />}
    </section>
  );
}
