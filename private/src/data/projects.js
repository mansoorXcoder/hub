import { owner } from './owner.js';
export const projectCategories = ['Web', 'App', 'AI/ML', 'Other'];
export const projectStatuses = ['Planned', 'In Progress', 'Completed'];
export const projectTypes = ['Personal', 'Academic', 'Professional'];

export const initialProjects = owner.Projects ?? [
  {
    id: 1,
    name: 'Prompt Engineering Lab (PE Lab)',
    description:
      'Experiment, learn, and master creating powerful AI prompts with structured templates and testing grounds.',
    demoUrl: 'https://lab-8xa.pages.dev/',
    tag: 'AI / Prompt Engineering',
    category: 'AI/ML',
    badge: 'Live AI Tool',
    demoAction: 'Launch Lab',
    status: 'Completed',
    tech: 'Web • Cloudflare Pages • LLM Prompting',
    details: 'A live workspace to test structured prompts and refine them through practice.',
  },
  {
    id: 2,
    name: 'Minimalist Budget Tracker',
    description:
      'Clean financial tracking application featuring LocalStorage state persistence and categorization.',
    demoUrl: 'https://mansoorxcoder.github.io/profiles/',
    demoLabel: 'Project site',
    badge: 'Frontend App',
    tech: 'HTML5 • CSS3 • JavaScript • LocalStorage',
    details: 'Tracks expenses, income and spending patterns in the browser.',
    tag: 'Web Application',
    category: 'App',
  },
  {
    id: 3,
    name: 'Movie Sharing Platform',
    description:
      'Movie discovery, ratings, and curated community watchlists with responsive interface styling.',
    demoUrl: 'https://mansoorxcoder.github.io/profiles/',
    demoLabel: 'Project site',
    badge: 'Web App',
    tech: 'JavaScript • Responsive Web • Modern UI',
    details: 'Search film recommendations and build personalized watchlists.',
    tag: 'Frontend Platform',
    category: 'Web',
  },
  {
    id: 'folio-reader',
    name: 'Folio Reader',
    description:
      'An offline ebook and comic reader with bookmarks, a notebook, reading habits, and multiple reading modes.',
    githubUrl: 'https://github.com/mansoorXcoder/codex_reader',
    repositoryPublic: false,
    demoUrl: '',
    tag: 'Android App',
    tech: 'Java • Android',
    status: 'In Progress',
    category: 'App',
  },
  {
    id: 'ml-nlp-models',
    name: 'ML & NLP Exploration Models',
    badge: 'AI & Data Science',
    category: 'AI/ML',
    description: 'Foundational machine learning models and natural language processing pipelines built for classification and textual insights.',
    tech: 'Python • Machine Learning • Data Science',
  },
];

// Default GitHub URL used when adding a new project without a custom link.
export const defaultGithubUrl = 'https://github.com/mansoorXcoder';
