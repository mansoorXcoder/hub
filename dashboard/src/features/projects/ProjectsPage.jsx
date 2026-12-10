import { localProjects } from './projectStore';
import { webUrl } from '../../lib/webUrl';
import React, { useState } from 'react';
import { profileConfig } from '../../data/profile';
import { initialProjects, defaultGithubUrl } from '../../data/projects';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { PlatformIcon } from '../../components/PlatformIcon';
import { PageFrame, PageHeader, InPageFooter } from '../../components/shared';
import { useToast } from '../../components/Toast';
import { Plus, ExternalLink, X } from 'lucide-react';

export function ProjectsPage() {
  const { showToast } = useToast();

  // Projects list — seeds from src/data/projects.js
  const [customProjects, setCustomProjects] = useState(localProjects.read);
  const projectsList = [...customProjects, ...initialProjects];

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDemoUrl, setNewDemoUrl] = useState('');

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      showToast('Project title is required', 'info');
      return;
    }

    const demoUrl = newDemoUrl.trim() ? webUrl(newDemoUrl) : '';
    if (demoUrl === null) {
      showToast('Enter an HTTP or HTTPS demo URL.', 'info');
      return;
    }
    const newProject = {
      id: crypto.randomUUID(),
      name: newTitle.trim(),
      description: newDesc.trim(),
      demoUrl,
      tag: 'Custom Project',
    };

    const { projects, saved } = localProjects.add(newProject);
    setCustomProjects(projects);
    setNewTitle('');
    setNewDesc('');
    setNewDemoUrl('');
    setShowAddForm(false);
    showToast(saved ? 'Project saved in this browser.' : 'Storage unavailable. Project kept until this tab reloads or closes.', saved ? 'success' : 'info');
  };

  return (
    <PageFrame>
      {/* ======================================================== */}
      {/* SCREEN 4: # Projects (Sketch Page 4)                     */}
      {/* Avatar with orbital small circles around it +            */}
      {/* (+) button + project cards with github links & demo links*/}
      {/* ======================================================== */}
      <section id="screen-projects" className="screen-view p-5 flex flex-col flex-1 space-y-5">

        {/* Header Title Bar with Home navigation button */}
        <PageHeader title="# Projects" />

        {/* Avatar surrounded by rotating celestial orbit circles (as drawn on sketch) */}
        <div className="relative overflow-hidden blueprint-border rounded-xl p-4 bg-theme-surface/30 flex flex-col items-center justify-center">
          <div className="relative w-32 h-32 flex items-center justify-center">

            {/* Rotating Planetary Ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-theme-border orbit-ring pointer-events-none">
              {/* Orbital satellite nodes */}
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border border-theme-border bg-blue-500 shadow-sm" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border border-theme-border bg-emerald-400 shadow-sm" />
              <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3.5 h-3.5 rounded-full border border-theme-border bg-amber-400 shadow-sm" />
              <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3.5 h-3.5 rounded-full border border-theme-border bg-purple-400 shadow-sm" />
            </div>

            {/* Stationary corner nodes matching hand sketch */}
            <span className="absolute top-2 left-2 w-2.5 h-2.5 rounded-full border border-theme-border bg-theme-surface" />
            <span className="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full border border-theme-border bg-theme-surface" />

            {/* Center profile avatar */}
            <div className="z-10">
              <ProfileAvatar size="w-16 h-16" />
            </div>
          </div>

          <div className="text-center mt-2">
            <span className="font-mono text-[10px] text-theme-accent font-semibold block">
              ● Orbital System Nodes (Active)
            </span>
            <span className="font-mono text-[11px] text-theme-text-muted">
              {profileConfig.name} • {profileConfig.handle}
            </span>
          </div>
        </div>

        {/* Projects Header with (+) add action as drawn */}
        <div className="flex items-center justify-between border-b border-theme-border pb-1.5">
          <span className="font-sketch text-xs font-semibold text-theme-text-primary">
            ↓ project feed ↓
          </span>
          <button
            type="button"
            onClick={() => setShowAddForm(!showAddForm)}
            title={showAddForm ? 'Cancel' : 'Add Project'}
            className="blueprint-border rounded-lg w-7 h-7 flex items-center justify-center bg-theme-surface hover:bg-theme-surface-hover transition font-mono font-bold text-xs text-theme-text-primary cursor-pointer shadow-xs"
          >
            {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Add Project Form (Expandable) */}
        {showAddForm && (
          <form
            onSubmit={handleAddProject}
            className="p-3.5 rounded-xl blueprint-border bg-theme-surface/50 space-y-2.5 animate-fade-in font-mono text-xs"
          >
            <div className="font-bold text-theme-text-primary text-[11px] flex items-center gap-1.5">
              <Plus className="w-3 h-3 text-theme-accent" />
              <span>Add Custom Project</span>
            </div>
            <input
              type="text"
              placeholder="Project title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full p-2 rounded-lg bg-theme-card blueprint-border text-theme-text-primary outline-none focus:ring-1 focus:ring-theme-accent text-xs"
            />
            <textarea
              placeholder="Short description..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              rows={2}
              className="w-full p-2 rounded-lg bg-theme-card blueprint-border text-theme-text-primary outline-none focus:ring-1 focus:ring-theme-accent text-xs"
            />
            <input
              type="url"
              placeholder="Demo link (https://...)"
              value={newDemoUrl}
              onChange={(e) => setNewDemoUrl(e.target.value)}
              className="w-full p-2 rounded-lg bg-theme-card blueprint-border text-theme-text-primary outline-none focus:ring-1 focus:ring-theme-accent text-xs"
            />
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1 rounded-lg border border-theme-border text-theme-text-muted hover:text-theme-text-primary text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 rounded-lg bg-theme-accent text-theme-card font-bold hover:opacity-90 text-xs shadow-xs"
              >
                Save Project
              </button>
            </div>
          </form>
        )}

        {/* Project Cards with github links & demo links */}
        {/* To add permanent projects, edit src/data/projects.js → initialProjects */}
        <div id="projectsListContainer" className="space-y-3 flex-1">
          {projectsList.map((project) => (
            <div
              key={project.id}
              className="blueprint-border rounded-xl p-4 bg-theme-surface/40 hover:bg-theme-surface transition space-y-3 shadow-xs group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-mono text-xs font-bold text-theme-text-primary group-hover:text-theme-accent transition">
                    {project.name}
                  </h4>
                  <p className="text-xs text-theme-text-secondary font-mono mt-0.5 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                {project.tag && (
                  <span className="font-mono text-[9px] px-1.5 py-0.5 rounded border border-theme-border bg-theme-card text-theme-text-muted shrink-0 ml-2">
                    {project.tag}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 pt-1 font-mono text-xs">
                <a
                  href={webUrl(project.githubUrl || defaultGithubUrl) ?? undefined}
                  target="_blank"
                  rel="noreferrer"
                  className="blueprint-border rounded-lg px-3 py-1.5 bg-theme-card hover:bg-theme-surface flex items-center gap-1.5 font-medium text-theme-text-primary transition"
                >
                  <PlatformIcon name="github" className="w-3.5 h-3.5" />
                  <span>github links</span>
                </a>

                {webUrl(project.demoUrl) && <a
                  href={webUrl(project.demoUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="blueprint-border rounded-lg px-3 py-1.5 bg-theme-accent/15 text-theme-accent hover:bg-theme-accent/25 flex items-center gap-1.5 font-medium transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>demo links</span>
                </a>}
              </div>
            </div>
          ))}
        </div>

        {/* In-frame footer */}
        <InPageFooter />

      </section>
    </PageFrame>
  );
}
