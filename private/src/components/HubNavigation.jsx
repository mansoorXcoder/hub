import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { routes } from '../config/routes';

const hubLinks = [
  ['home', 'Home'], ['about', 'About'], ['projects', 'Projects'],
  ['showcase', 'Portfolio'], ['credentials', 'Credentials'], ['connections', 'Connections'],
];

export function PageLinks({ page, homeIcon = false, onNavigate }) {
  return hubLinks.map(([id, label]) => (
    <Link key={id} to={routes[id]} aria-current={page === id ? 'page' : undefined} onClick={onNavigate}>
      {homeIcon && id === 'home' && <Home size={17} aria-hidden="true" />}
      {label}
    </Link>
  ));
}
