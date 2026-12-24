import { owner } from './owner.js';
import resume from '../../../assets/resumes/resume.pdf?url&no-inline';
import general from '../../../assets/resumes/general.pdf?url&no-inline';
import web from '../../../assets/resumes/web-development.pdf?url&no-inline';
import ai from '../../../assets/resumes/ai-data-science.pdf?url&no-inline';
import generalText from '../../../assets/resumes/general.txt?url&no-inline';
import webText from '../../../assets/resumes/web-development.txt?url&no-inline';
import aiText from '../../../assets/resumes/ai-data-science.txt?url&no-inline';
import { profileConfig } from './profile';
import { siteContent } from './site';

// Dates reflect the last recorded content edits, not the PDF conversion.
export const resumes = [
  {
    id: 'mansoor-resume',
    title: 'P. Mansoor Ali Khan',
    description: 'Personal résumé · 2 pages',
    viewUrl: resume,
    updated: '2026-10-27',
  },
  {
    id: 'resume',
    ...siteContent.credentials.generalResume,
    viewUrl: general,
    textUrl: generalText,
    textName: 'Pathan_Mansoor_Ali_Khan_CV.txt',
    updated: '2026-12-10',
  },
  {
    id: 'web-development-resume',
    title: 'Web Development',
    description: 'Frontend development, web technologies, and independent projects.',
    viewUrl: web,
    textUrl: webText,
    updated: '2026-12-10',
  },
  {
    id: 'ai-data-science-resume',
    title: 'AI & Data Science',
    description: 'AI & Data Science education, programming, and Prompt Engineering Lab.',
    viewUrl: ai,
    textUrl: aiText,
    updated: '2026-12-10',
  },
].map(entry => ({ ...entry, organization: profileConfig.name, category: 'Résumé', downloadUrl: entry.viewUrl }));

// Supply id, title, organization, category, issued, verificationUrl and optional
// description, logo, viewUrl (local image/PDF), downloadUrl, downloadName.
const badges = [{
  id: 'python-badge', title: 'Python', category: 'Badges',
  description: 'Three-star Python badge', logo: 'py.png',
  viewUrl: 'py.png', downloadUrl: 'py.png',
}];

// Owner Studio saves portable filenames. Vite resolves the correct URL for each build.
export const certificateRecords = owner.Certificates ?? badges;
const files = import.meta.glob('../../../assets/certificates/*.{jpg,jpeg,png,webp,pdf}', {
  eager: true, import: 'default', query: '?url&no-inline',
});
const resolveFile = value => files['../../../assets/certificates/' + value] || value;
export const certificates = certificateRecords.map(entry => ({
  ...entry,
  logo: resolveFile(entry.logo),
  viewUrl: resolveFile(entry.viewUrl),
  downloadUrl: resolveFile(entry.downloadUrl),
}));
