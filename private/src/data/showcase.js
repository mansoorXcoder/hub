import { initialProjects, defaultGithubUrl } from './projects.js';

export const portfolioWorks = initialProjects.filter(project => project.badge).map(project => ({
  ...project,
  url: project.demoAction ? project.demoUrl : defaultGithubUrl,
  actionLabel: project.demoAction || 'GitHub profile',
}));

export const milestoneTicker = [
  '🎓 2nd-Year B.Tech (AI & DS)',
  '🚀 PE Lab Live Project Creator',
  '⚡ Python, JS, Java & ML Builder',
];
