/**
 * Personal Digital Hub - Showcase / Portfolio Configuration
 *
 * Edit this file to manage your portfolio entries, milestones ticker,
 * and CV download content — all independently from the page layout.
 *
 * ─── SECTIONS ──────────────────────────────────────────────────────────────
 *  1. portfolioWorks   — Your case-study cards (title, description, tech, URL)
 *  2. milestoneTicker  — Rolling marquee strings shown above the avatar
 *  3. cvContent        — The text that gets downloaded when clicking "CV download"
 */

// 1. Portfolio Works
//    Each entry renders as a card in the Showcase page.
//    Fields:
//      id          – Unique key (no spaces)
//      title       – Short card label ("> Portfolio - 1" style)
//      name        – Full project name
//      badge       – Short category badge text
//      badgeColor  – Tailwind classes for the badge colour
//      description – One-to-two sentence summary
//      tech        – Comma-separated tech stack string
//      url         – Link for the action button
//      actionLabel – Label on the action button
export const portfolioWorks = [
  {
    id: 'pe-lab',
    title: '> Portfolio - 1',
    name: 'Prompt Engineering Lab (PE Lab)',
    badge: 'Live AI Tool',
    badgeColor: 'bg-blue-500/10 text-theme-accent border-theme-border',
    description:
      'Interactive environment to experiment, learn, and master creating powerful AI prompts with structured templates and testing grounds.',
    tech: 'Web • Cloudflare Pages • LLM Prompting',
    url: 'https://lab-8xa.pages.dev/',
    actionLabel: 'Launch Lab',
  },
  {
    id: 'budget-tracker',
    title: '> Portfolio - 2',
    name: 'Minimalist Budget Tracker',
    badge: 'Frontend App',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-theme-border',
    description:
      'Clean, minimalist budget tracking web application with persistent LocalStorage for tracking expenses, income, and spending patterns.',
    tech: 'HTML5 • CSS3 • JavaScript • LocalStorage',
    url: 'https://github.com/mansoorXcoder',
    actionLabel: 'View Code',
  },
  {
    id: 'movie-sharing',
    title: '> Portfolio - 3',
    name: 'Movie Sharing Platform',
    badge: 'Web App',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-theme-border',
    description:
      'Curated platform for discovering and sharing film recommendations with search capabilities and personalized watchlists.',
    tech: 'JavaScript • Responsive Web • Modern UI',
    url: 'https://github.com/mansoorXcoder',
    actionLabel: 'View Code',
  },
  {
    id: 'ml-nlp-models',
    title: '> Portfolio - 4',
    name: 'ML & NLP Exploration Models',
    badge: 'AI & Data Science',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-theme-border',
    description:
      'Foundational machine learning models and natural language processing pipelines built for classification and textual insights.',
    tech: 'Python • Machine Learning • Data Science',
    url: 'https://github.com/mansoorXcoder',
    actionLabel: 'Explore Repo',
  },
];

// 2. Milestone Ticker
//    Strings scrolled in the top marquee of the Showcase page.
//    Duplicate entries create a seamless infinite loop.
export const milestoneTicker = [
  '🎓 2nd-Year B.Tech (AI & DS)',
  '🚀 PE Lab Live Project Creator',
  '💻 10+ Connected Coding & Social Platforms',
  '⚡ Python, JS, Java & ML Builder',
  // Duplicates below for seamless scroll loop
  '🎓 2nd-Year B.Tech (AI & DS)',
  '🚀 PE Lab Live Project Creator',
  '💻 10+ Connected Coding & Social Platforms',
  '⚡ Python, JS, Java & ML Builder',
];

// 3. CV Download Content
//    This plain-text block is what gets saved when the user clicks "CV download".
//    Edit freely — it will not affect any other part of the site.
export const cvContent = `PATHAN MANSOOR ALI KHAN - RESUME
Role: AI & Data Science Student | Full Stack Developer | Tech Explorer
Institution: Usha Rama College of Engineering and Technology (2022 - 2026)
GitHub: https://github.com/mansoorXcoder
LinkedIn: https://linkedin.com/in/pathan-mansur-953498372/
Email: mansoor786p.edu@gmail.com

TECHNICAL CORE:
Languages: Python, JavaScript, Java, C
Technologies: React, Tailwind CSS, Machine Learning, NLP, Prompt Engineering
Live Project: Prompt Engineering Lab (https://lab-8xa.pages.dev/)

(Generated from Personal Digital Hub)`;

// CV file name used when downloading
export const cvFileName = 'Pathan_Mansoor_Ali_Khan_CV.txt';
