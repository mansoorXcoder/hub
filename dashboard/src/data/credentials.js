import webDevelopment from '../assets/resumes/web-development.txt?url&no-inline';
import aiDataScience from '../assets/resumes/ai-data-science.txt?url&no-inline';

export const roleResumes = [
  {
    id: 'web-development-resume',
    title: 'Web Development',
    organization: 'Pathan Mansoor Ali Khan',
    description: 'Frontend development, web technologies, and independent projects.',
    category: 'Résumé',
    viewUrl: webDevelopment,
    downloadUrl: webDevelopment,
  },
  {
    id: 'ai-data-science-resume',
    title: 'AI & Data Science',
    organization: 'Pathan Mansoor Ali Khan',
    description: 'AI & Data Science education, programming, and Prompt Engineering Lab.',
    category: 'Résumé',
    viewUrl: aiDataScience,
    downloadUrl: aiDataScience,
  },
];

// Add verified credentials with id, title, organization, description and optional
// logo, viewUrl and downloadUrl. Import local logos and documents so they work on Pages.
export const certificates = [];
