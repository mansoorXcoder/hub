import { owner } from './owner.js';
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
export const certificates = owner.Certificates ?? [];
