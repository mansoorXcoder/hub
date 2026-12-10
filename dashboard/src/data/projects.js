/**
 * Personal Digital Hub - Projects Configuration
 *
 * Edit this file to manage the project cards on the Projects page.
 * New projects added here are shown immediately — no page edits needed.
 *
 * Fields per project:
 *   id          – Unique number or string key
 *   name        – Project display name
 *   description – One-to-two sentence summary
 *   githubUrl   – Link for the "github links" button
 *   demoUrl     – Link for the "demo links" button
 *   category    - Dashboard filter category
 *   tag         – Short category label shown as a badge
 */

export const initialProjects = [
  {
    id: 1,
    name: 'Prompt Engineering Lab (PE Lab)',
    description:
      'Experiment, learn, and master creating powerful AI prompts with structured templates and testing grounds.',
    githubUrl: 'https://github.com/mansoorXcoder',
    demoUrl: 'https://lab-8xa.pages.dev/',
    tag: 'AI / Prompt Engineering',
    category: 'AI/ML',
  },
  {
    id: 2,
    name: 'Minimalist Budget Tracker',
    description:
      'Clean financial tracking application featuring LocalStorage state persistence and categorization.',
    githubUrl: 'https://github.com/mansoorXcoder',
    demoUrl: 'https://mansoorxcoder.github.io/profiles/',
    tag: 'Web Application',
    category: 'App',
  },
  {
    id: 3,
    name: 'Movie Sharing Platform',
    description:
      'Movie discovery, ratings, and curated community watchlists with responsive interface styling.',
    githubUrl: 'https://github.com/mansoorXcoder',
    demoUrl: 'https://mansoorxcoder.github.io/profiles/',
    tag: 'Frontend Platform',
    category: 'Web',
  },
  {
    id: 'folio-reader',
    name: 'Folio Reader',
    description:
      'An offline ebook and comic reader with bookmarks, a notebook, reading habits, and multiple reading modes.',
    githubUrl: 'https://github.com/mansoorXcoder/codex_reader',
    demoUrl: '',
    tag: 'Android App',
    category: 'App',
  },
];

// Default GitHub URL used when adding a new project without a custom link.
export const defaultGithubUrl = 'https://github.com/mansoorXcoder';
