import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Award, Download, FileText } from 'lucide-react';
import { ContentLink, PageStatus, SafeImage } from '../../components/PageStatus';
import { certificates, resumes } from '../../data/credentials';
import { profileConfig as profile } from '../../data/profile';
import { assetUrl } from '../../lib/webUrl';
import { siteContent } from '../../data/site';
import { Carousel } from '../dashboard/Carousel';
import { Filters } from '../dashboard/ui';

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
const categories = ['Certificates', 'Education', ...new Set(certificates.map(entry => entry.category)
  .filter(category => category && !['Education', 'Certificates'].includes(category)))];

function DocumentPreview({ entry, onClose }) {
  const dialog = useRef(null);
  const src = assetUrl(entry.viewUrl);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return <dialog ref={dialog} className="dash-preview" aria-labelledby="preview-title" onCancel={onClose}>
    <div className="dash-actions">
      <h2 id="preview-title">{entry.title}</h2>
      <ContentLink asset href={src} target="_blank" rel="noreferrer" className="dash-button">Open separately <ArrowUpRight size={15} /></ContentLink>
      <button type="button" className="dash-button" onClick={onClose}>Close</button>
    </div>
    {/\.pdf(?:$|[?#])/i.test(src)
      ? <iframe title={entry.title} src={src} />
      : <SafeImage src={src} alt={entry.title} />}
  </dialog>;
}

export function CredentialsPage() {
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  const current = tabs.find(tab => hash === '#' + tab.id) || tabs[0];
  const activeTab = current.id;
  const isResumeTab = activeTab === 'resumes';
  const [filter, setFilter] = useState(certificates.length ? 'Certificates' : 'Education');
  const [preview, setPreview] = useState(null);
  const entries = isResumeTab ? resumes : filter === 'Education' ? [education]
    : certificates.filter(entry => filter === 'Certificates' || entry.category === filter);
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
              {!isResumeTab && <Filters label="Credential category" options={categories} value={filter} onChange={setFilter} />}
            </div>
            {entries.length ? (
              <Carousel label={title} itemLabel="credential" resetKey={isResumeTab ? activeTab : filter}>
                {entries.map(entry => <article className="dash-credential" key={entry.id}>
                  <div className="dash-credential-decoration">
                    {entry.logo ? <SafeImage src={entry.logo} alt={entry.organization + ' logo'} width="30" height="30" /> : <Award size={25} />}
                    <span>{entry.category}</span>
                  </div>
                  <h2>{entry.title}</h2><strong>{entry.organization}</strong>{entry.description && <p>{entry.description}</p>}
                  {entry.issued && <p>Issued <time dateTime={entry.issued}>{entry.issued}</time></p>}
                  {entry.updated && <p>Last updated <time dateTime={entry.updated}>{entry.updated}</time></p>}
                  {entry.verificationUrl && <ContentLink href={entry.verificationUrl} className="dash-button" target="_blank" rel="noreferrer">Verify <ArrowUpRight size={15} /></ContentLink>}
                  {(entry.viewUrl || entry.downloadUrl) && <div className="dash-actions">
                    {assetUrl(entry.viewUrl) && <button className="dash-button" type="button" onClick={() => setPreview(entry)}><FileText size={15} /> Preview</button>}
                    {entry.downloadUrl && <ContentLink asset className="dash-button" href={entry.downloadUrl} download={entry.downloadName || true}><Download size={15} /> Download</ContentLink>}
                    {entry.textUrl && <ContentLink asset className="dash-button" href={entry.textUrl} download={entry.textName || entry.id + '.txt'}>Text version</ContentLink>}
                  </div>}
                </article>)}
              </Carousel>
            ) : <PageStatus type="soon" description="No certificates have been published yet." />}
            {preview && <DocumentPreview entry={preview} onClose={() => setPreview(null)} />}
          </>}
        </div>
      ))}
    </section>
  );
}
