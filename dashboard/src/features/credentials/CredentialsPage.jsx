import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Award, Download, FileText } from 'lucide-react';
import { ContentLink, PageStatus, SafeImage } from '../../components/PageStatus';
import { certificates, roleResumes } from '../../data/credentials';
import { profileConfig as profile } from '../../data/profile';
import { cvContent } from '../../data/showcase';
import { siteContent } from '../../data/site';
import { Carousel } from '../dashboard/Carousel';
import { Filters } from '../dashboard/ui';
import { downloadCv } from './downloadCv';

const tabs = [
  { id: 'certificates', label: 'Certificates', description: siteContent.credentials.certificateDescription },
  { id: 'resumes', label: 'Resumes', description: siteContent.credentials.resumeDescription },
];

const education = {
  id: 'education',
  ...siteContent.credentials.education,
  organization: profile.institution,
  category: 'Education',
  description: profile.year,
};
const generalResume = {
  id: 'resume',
  ...siteContent.credentials.generalResume,
  organization: profile.name,
  category: 'Résumé',
};
const certificateEntries = certificates.map(entry => ({ ...entry, category: 'Certificates' }));
const resumeEntries = [generalResume, ...roleResumes];

export function CredentialsPage() {
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  const current = tabs.find(tab => hash === '#' + tab.id) || tabs[0];
  const activeTab = current.id;
  const isResumeTab = activeTab === 'resumes';
  const [filter, setFilter] = useState(certificateEntries.length ? 'Certificates' : 'Education');
  const [showResume, setShowResume] = useState(false);
  const entries = isResumeTab ? resumeEntries : filter === 'Education' ? [education] : certificateEntries;
  const title = current.label;

  function selectTab(id) {
    if (id !== activeTab) navigate({ search, hash: '#' + id });
  }

  function onTabKeyDown(event) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const buttons = Array.from(event.currentTarget.querySelectorAll('[role="tab"]'));
    const index = buttons.indexOf(event.target);
    if (index < 0) return;
    event.preventDefault();
    const offset = event.key === 'ArrowLeft' ? -1 : 1;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + offset + tabs.length) % tabs.length;
    buttons[next].focus();
    selectTab(tabs[next].id);
  }

  return (
    <section className="dash-panel dash-section" aria-labelledby="credentials-title">
      <h1 id="credentials-title">Credentials</h1>
      <div className="dash-filters dash-credential-tabs" role="tablist" aria-label="Credentials" onKeyDown={onTabKeyDown}>
        {tabs.map(({ id, label }) => (
          <button key={id} type="button" role="tab" id={'tab-' + id} aria-controls={'panel-' + id}
            aria-selected={activeTab === id} tabIndex={activeTab === id ? 0 : -1} onClick={() => selectTab(id)}>
            {label}
          </button>
        ))}
      </div>
      {tabs.map(({ id, description }) => (
        <div key={id} id={'panel-' + id} role="tabpanel" aria-labelledby={'tab-' + id} hidden={id !== activeTab}
          tabIndex={id === activeTab ? 0 : undefined}>
          {id === activeTab && <>
            <div className="dash-section-header dash-credential-header">
              <p>{description}</p>
              {!isResumeTab && <Filters label="Credential category" options={['Certificates', 'Education']} value={filter} onChange={setFilter} />}
            </div>
            {entries.length ? (
              <Carousel label={title} itemLabel="credential" resetKey={isResumeTab ? activeTab : filter}>
                {entries.map(entry => <article className="dash-credential" key={entry.id}>
                  <div className="dash-credential-decoration">
                    {entry.logo ? <SafeImage src={entry.logo} alt={entry.organization + ' logo'} width="30" height="30" /> : <Award size={25} />}
                    <span>{entry.category}</span>
                  </div>
                  <h2>{entry.title}</h2><strong>{entry.organization}</strong>{entry.description && <p>{entry.description}</p>}
                  {entry.id === 'resume' && <div className="dash-actions">
                    <button type="button" className="dash-button" aria-expanded={showResume} aria-controls={showResume ? 'general-resume-preview' : undefined} onClick={() => setShowResume(!showResume)}><FileText size={15} /> {showResume ? 'Hide' : 'View'}</button>
                    <button type="button" className="dash-button" onClick={downloadCv}><Download size={15} /> Download</button>
                  </div>}
                  {(entry.viewUrl || entry.downloadUrl) && <div className="dash-actions">
                    {entry.viewUrl && <ContentLink asset className="dash-button" href={entry.viewUrl} target="_blank" rel="noreferrer">View <ArrowUpRight size={15} /></ContentLink>}
                    {entry.downloadUrl && <ContentLink asset className="dash-button" href={entry.downloadUrl} download={entry.downloadName || (isResumeTab ? entry.id + '.txt' : true)}><Download size={15} /> Download</ContentLink>}
                  </div>}
                </article>)}
              </Carousel>
            ) : <PageStatus type="soon" description="No certificates have been published yet." />}
            {isResumeTab && showResume && <pre id="general-resume-preview" className="dash-resume">{cvContent}</pre>}
          </>}
        </div>
      ))}
    </section>
  );
}
