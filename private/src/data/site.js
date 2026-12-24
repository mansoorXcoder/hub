import { owner } from './owner.js';
export const siteContent = owner.Pages ?? {
  brandSubtitle: 'Personal Digital Hub',
  about: {
    image: 'coastal-portrait',
    experience: 'Web development and machine learning',
    interests: 'Exploring language processing, experimenting with prompts and gaming.',
    objective: 'Become a full-stack developer and build on my studies in AI and data science.',
    achievement: 'Creator of Prompt Engineering Lab',
  },
  projects: {
    description: 'Web apps, AI experiments and tools I’ve built.',
    thumbnails: { Web: 'canal', App: 'railway', 'AI/ML': 'torii', Other: 'railway' },
  },
  portfolio: {
    description: 'Building across web development, AI and data science.',
    image: 'evening-portrait',
    landscapes: ['canal', 'torii'],
    skills: [
      'Python, JavaScript, Java & C',
      'HTML, CSS, React & Tailwind CSS',
      'Git, GitHub & Cloudflare Pages',
      'Machine learning, NLP & prompt engineering',
    ],
    domains: ['Full-stack development', 'AI/ML', 'Data Engineering'],
    experience: ['Built and published Prompt Engineering Lab and worked on the Folio Reader Android app.'],
    internships: [],
  },
  connections: {
    japaneseName: 'マンスール',
    image: 'connections',
    groups: { social: 'Social Media', gaming: 'Gaming', tech: 'Tech Hub' },
  },
  credentials: {
    education: { title: 'B.Tech in AI & Data Science' },
    generalResume: { title: 'Professional Résumé', description: 'Education, technologies and current work.' },
    certificateDescription: 'Education and professional credentials.',
    resumeDescription: 'Professional documents available to view or download.',
  },
  // Set to a bundled import, a site-root path, or an HTTPS image URL.
  background: '',
};
