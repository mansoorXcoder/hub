import React, { useState } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import { ContentLink, PageStatus } from '../../components/PageStatus';
import { siteContent } from '../../data/site';
import { Carousel } from './Carousel';
import { useToast } from '../../components/Toast';
import { PlatformIcon } from '../../components/PlatformIcon';
import { defaultGithubUrl, initialProjects } from '../../data/projects';
import { localProjects } from '../projects/projectStore';
import { webUrl } from '../../lib/webUrl';
import { Art, Filters } from './ui';

const categories = ['All', 'Web', 'App', 'AI/ML', 'Other'];
const artwork = { Web: 'canal', App: 'railway', 'AI/ML': 'torii', Other: 'railway' };
const categoryOf = project => categories.slice(1).includes(project.category) ? project.category : 'Other';

export function ProjectsSection() {
  const [customProjects, setCustomProjects] = useState(localProjects.read);
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const { showToast } = useToast();
  const visible = [...customProjects, ...initialProjects].filter(project => filter === 'All' || filter === categoryOf(project));

  function addProject(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = fields.get('title').trim();
    const demoValue = fields.get('demo').trim();
    const demoUrl = demoValue ? webUrl(demoValue) : '';
    if (!name || demoUrl === null) {
      showToast(!name ? 'Project title is required.' : 'Enter an HTTP or HTTPS demo URL.', 'info');
      return;
    }

    const project = { id: crypto.randomUUID(), name, description: fields.get('description').trim(), demoUrl, tag: 'Custom Project' };
    const { projects, saved } = localProjects.add(project);
    setCustomProjects(projects);
    setFilter('All');
    setShowForm(false);
    showToast(saved ? 'Project saved in this browser.' : 'Storage unavailable. Project kept until this tab closes or reloads.', saved ? 'success' : 'info');
  }

  return (
    <section id="projects" className="dash-panel dash-section" aria-labelledby="project-title">
      <div className="dash-section-header">
        <div><h1 id="project-title">My Projects</h1><p>{siteContent.projects.description}</p></div>
        <div className="dash-actions">
          <Filters label="Project categories" options={categories} value={filter} onChange={setFilter} />
          <button type="button" className="dash-icon-button dash-bordered" aria-label={showForm ? 'Close project form' : 'Add custom project'} aria-expanded={showForm} onClick={() => setShowForm(!showForm)}>{showForm ? <X size={18} /> : <Plus size={18} />}</button>
        </div>
      </div>
      {showForm && <form className="dash-form dash-add-form" onSubmit={addProject}>
        <label>Project title<input name="title" required /></label>
        <label>Demo link <small>(optional)</small><input type="url" name="demo" placeholder="https://" /></label>
        <label>Description <small>(optional)</small><textarea name="description" rows="2" /></label>
        <button className="dash-button dash-primary" type="submit">Save Project</button>
      </form>}
      {visible.length ? <Carousel label="Projects" itemLabel="project" resetKey={filter + ':' + visible.length}>
        {visible.map(project => {
          const category = categoryOf(project);
          const demo = project.demoUrl;
          const github = project.githubUrl || defaultGithubUrl;
          return <article className="dash-project" key={project.id}>
            <div className="dash-project-image"><Art name={siteContent.projects.thumbnails[category]} src={project.image} alt={project.imageAlt ?? ''} /><span>{category}</span></div>
            <div className="dash-project-body">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="dash-project-links">
                {github && <ContentLink href={github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.name}`}><PlatformIcon name="github" className="dash-social-icon" /> GitHub</ContentLink>}
                {demo && <ContentLink href={demo} target="_blank" rel="noreferrer" aria-label={`Open demo for ${project.name}`}>Live demo <ArrowUpRight size={15} /></ContentLink>}
              </div>
            </div>
          </article>;
        })}
      </Carousel> : <PageStatus description="No projects in this category yet." />}
    </section>
  );
}
