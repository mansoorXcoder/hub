import React from 'react';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness, GraduationCap, Home, LayoutGrid, Share2, UserRound } from 'lucide-react';
import { routes } from '../config/routes';

export const hubLinks = [
  ['home', 'Home', Home], ['about', 'About', UserRound], ['projects', 'Projects', LayoutGrid],
  ['showcase', 'Portfolio', BriefcaseBusiness], ['credentials', 'Credentials', GraduationCap],
  ['connections', 'Connections', Share2],
];

export function PageLinks({ items = hubLinks, page, compact = false, homeIcon = false, onNavigate }) {
  return items.map(([id, label, Icon]) => (
    <Link key={id} to={routes[id]} aria-current={page === id ? 'page' : undefined} aria-label={compact ? label : undefined} title={compact ? label : undefined} onClick={onNavigate}>
      {(compact || (homeIcon && id === 'home')) && <Icon size={17} aria-hidden="true" />}
      {!compact && label}
    </Link>
  ));
}
