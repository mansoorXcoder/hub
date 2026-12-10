import { routes } from '../config/routes';

/**
 * Home Screen - Left Half Wireframe Cards
 *
 * Decouples the 4 primary interactive navigational boxes from JSX.
 * Each card navigates to its own dedicated blueprint screen!
 */

export const homeWireframeCards = [
  {
    id: 'socialhub',
    title: 'Social Media',
    subtitle: 'Connect',
    route: routes.connections + '#social',
    status: 'active',
    badge: 'Screen 2',
    description: 'Verified social handles, developer profiles, and direct channels.'
  },
  {
    id: 'showcase',
    title: 'Showcase',
    subtitle: 'Portfolio',
    route: routes.showcase,
    status: 'active',
    badge: 'Screen 3',
    description: 'Curated case studies, CV download, and milestones.'
  },
  {
    id: 'projects',
    title: 'Projects',
    subtitle: 'Work',
    route: routes.projects,
    status: 'active',
    badge: 'Screen 4',
    description: 'Orbital planetary node viewer, project feed, and demo links.'
  },
  {
    id: 'techhub',
    title: 'Tech Hub',
    subtitle: 'Resources',
    route: routes.connections + '#tech-hub',
    status: 'active',
    badge: 'Screen 5',
    description: 'Sparkle tech header, dual-direction ticker marquees & link block.'
  }
];
