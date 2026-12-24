import { webUrl } from '../../lib/webUrl.js';

const storageKey = 'hub_projects_v1';

function isProject(item) {
  return item && typeof item.id === 'string' && typeof item.name === 'string' &&
    item.name.trim() && typeof item.description === 'string' &&
    ['type', 'status', 'category', 'tech', 'tag', 'details', 'image', 'imageAlt', 'demoLabel'].every(key =>
      item[key] === undefined || typeof item[key] === 'string') &&
    (!item.githubUrl || webUrl(item.githubUrl)) &&
    (item.demoUrl === '' || webUrl(item.demoUrl));
}

export function createProjectStore(getStorage) {
  let pending = [];

  function read() {
    try {
      const saved = JSON.parse(getStorage().getItem(storageKey) || '[]');
      const valid = Array.isArray(saved) ? saved.filter(isProject) : [];
      return [...pending, ...valid.filter(item => !pending.some(entry => entry.id === item.id))];
    } catch {
      return pending;
    }
  }

  return {
    read,
    add(project) {
      const projects = [project, ...read()];
      try {
        getStorage().setItem(storageKey, JSON.stringify(projects));
        pending = [];
        return { projects, saved: true };
      } catch {
        pending = projects;
        return { projects, saved: false };
      }
    },
  };
}

export const localProjects = createProjectStore(() => window.localStorage);
