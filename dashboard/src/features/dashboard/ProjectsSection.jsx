import React, { useState } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';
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
        <div><h2 id="project-title">My Projects</h2><p>Web apps, AI experiments and tools I’ve built.</p></div>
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
      <div className="dash-project-grid">
        {visible.map(project => {
          const category = categoryOf(project);
          const demo = webUrl(project.demoUrl);
          const github = webUrl(project.githubUrl || defaultGithubUrl);
          return <article className="dash-project" key={project.id}>
            <div className="dash-project-image"><Art name={artwork[category]} /><span>{category}</span></div>
            <div className="dash-project-body">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="dash-project-links">
                {github && <a href={github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.name}`}><PlatformIcon name="github" className="dash-social-icon" /> GitHub</a>}
                {demo && <a href={demo} target="_blank" rel="noreferrer" aria-label={`Open demo for ${project.name}`}>Live demo <ArrowUpRight size={15} /></a>}
              </div>
            </div>
          </article>;
        })}
      </div>
      {!visible.length && <p className="dash-empty" role="status">No projects in this category yet.</p>}
    </section>
  );
}
