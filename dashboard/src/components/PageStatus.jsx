import React, { Component, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { routes } from '../config/routes';
import { assetUrl, externalUrl } from '../lib/webUrl';

const messages = {
  empty: ['Nothing here yet', 'There is no content to display in this category.'],
  soon: ['Coming Soon', 'Check back for new content.'],
  error: ['Something went wrong', 'This page could not be loaded. Try refreshing.'],
  loading: ['Loading…'],
  missing: ['Page not found', 'This address does not match a page on the Hub.'],
};

export function PageStatus({ type = 'empty', description }) {
  const [title, defaultDescription] = messages[type];
  return (
    <div className="dash-panel dash-status-card" role={type === 'error' ? 'alert' : 'status'}>
      <strong>{title}</strong>
      {(description || defaultDescription) && <p>{description || defaultDescription}</p>}
      {type === 'missing' && <Link className="dash-button" to={routes.home}>Go Home</Link>}
      {type === 'error' && <button className="dash-button" type="button" onClick={() => window.location.reload()}>Reload page</button>}
    </div>
  );
}

export class PageBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <PageStatus type="error" /> : this.props.children;
  }
}

export function SafeImage({ src, fallback, alt = '', ...props }) {
  const [failed, setFailed] = useState([]);
  const image = [assetUrl(src, true), assetUrl(fallback, true)]
    .find(candidate => candidate && !failed.includes(candidate));
  if (!image) return <span className={props.className} role={alt ? 'img' : undefined} aria-label={alt ? alt + ' (image unavailable)' : undefined} aria-hidden={alt ? undefined : true} />;
  return <img {...props} src={image} alt={alt} onError={() => setFailed(previous => [...previous, image])} />;
}

const assetChecks = new Map();

function checkAsset(path) {
  if (!assetChecks.has(path)) {
    const result = fetch(path, { method: 'HEAD' })
      .then(response => response.ok || response.status === 405 || response.status === 501)
      .catch(() => true);
    assetChecks.set(path, result);
  }
  return assetChecks.get(path);
}

export function ContentLink({ href, asset = false, mail = false, children, ...props }) {
  const destination = asset ? assetUrl(href) : externalUrl(href, mail);
  const [broken, setBroken] = useState(null);

  useEffect(() => {
    if (!asset || !destination?.startsWith('/')) return;
    let active = true;
    checkAsset(destination).then(available => {
      if (active && !available) setBroken(destination);
    });
    return () => { active = false; };
  }, [asset, destination]);

  if (!destination || destination === broken) {
    return <span className={props.className} aria-disabled="true" title="Link unavailable">{children}<small className="dash-link-note">Link unavailable</small></span>;
  }
  return <a {...props} href={destination}>{children}</a>;
}
