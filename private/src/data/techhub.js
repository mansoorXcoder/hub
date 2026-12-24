import { owner } from './owner.js';
import { initialProjects } from './projects.js';
const lab = initialProjects.find(project => project.demoAction);

export const technologies = [
  '▸ DOCKER CONTAINER',
  '▸ TAILWIND CSS',
  '▸ POSTGRESQL ENGINE',
  '▸ FASTAPI SERVER',
  '▸ PYTORCH MODELS',
  '▸ PYTHON 3.13',
  '▸ REACT 18',
  '⚡ KAFKA EVENT STREAM',
  '⚡ REDIS CACHE',
  '⚡ RUST WASM RUNTIME',
  '⚡ NEXT.JS APPS',
  '⚡ MACHINE LEARNING',
  '⚡ NLP PIPELINES',
];

export const curatedBookmarks = owner.Resources ?? [
  {
    id: 'pe-lab',
    group: 'Tools',
    title: lab?.name,
    description: lab?.details,
    url: lab?.demoUrl,
  },
  {
    id: 'tailwind',
    group: 'Tools',
    title: 'Tailwind CSS Documentation',
    description: 'Utility-first CSS framework for rapid UI styling',
    url: 'https://tailwindcss.com',
  },
  {
    id: 'lucide',
    group: 'Communities',
    title: 'Lucide Minimal Vector Icons',
    description: 'Community-maintained open-source SVG icon library',
    url: 'https://lucide.dev',
  },
  {
    id: 'mdn',
    group: 'Learning',
    title: 'MDN Web Platform Reference',
    description: 'Authoritative documentation for JavaScript & Web APIs',
    url: 'https://developer.mozilla.org',
  },
  {
    id: 'python',
    group: 'Learning',
    title: 'Python Official Language Reference',
    description: 'Standard library, data science & async concurrency',
    url: 'https://docs.python.org/3/',
  },
];
