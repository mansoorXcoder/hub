import React from 'react';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness, FileText, GraduationCap, Home, LayoutGrid, Mail, Share2, Sparkles, UserRound } from 'lucide-react';
import { routes } from '../config/routes';

export const hubLinks = [
  ['home', 'Home', Home], ['about', 'About', UserRound], ['projects', 'Projects', LayoutGrid],
  ['showcase', 'Portfolio', BriefcaseBusiness], ['credentials', 'Certificates', GraduationCap],
  ['resumes', 'Résumés', FileText], ['connections', 'Connections', Share2],
  ['animations', 'Animations', Sparkles], ['contact', 'Contact', Mail],
];

export function PageLinks({ items = hubLinks, page, compact = false, homeIcon = false, onNavigate }) {
  return items.map(([id, label, Icon]) => (
    <Link key={id} to={routes[id]} aria-current={page === id ? 'page' : undefined} aria-label={compact ? label : undefined} title={compact ? label : undefined} onClick={onNavigate}>
      {(compact || (homeIcon && id === 'home')) && <Icon size={17} aria-hidden="true" />}
      {!compact && label}
    </Link>
  ));
}
