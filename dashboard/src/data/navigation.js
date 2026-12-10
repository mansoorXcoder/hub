import { routes } from '../config/routes';

/**
 * Personal Digital Hub - Navigation Architecture Configuration
 *
 * Defines all 5 dedicated blueprint screens corresponding to each wireframe view:
 * 1. Home (Screen 1)
 * 2. Social Media (Screen 2)
 * 3. Showcase (Screen 3)
 * 4. Projects (Screen 4)
 * 5. Tech Hub (Screen 5)
 */

export const navItems = [
  {
    id: 'home',
    label: 'Home',
    path: routes.home,
    icon: 'home',
    status: 'active',
    badge: 'Screen 1',
    description: 'Central overview, profile identity, blueprint cards, and study records.'
  },
  {
    id: 'social',
    label: 'Social Media',
    path: routes.connections + '#social',
    icon: 'share2',
    status: 'active',
    badge: 'Screen 2',
    description: 'Direct social channels, professional networks, handles, and copyable IDs.'
  },
  {
    id: 'showcase',
    label: 'Showcase',
    path: routes.showcase,
    icon: 'briefcase',
    status: 'active',
    badge: 'Screen 3',
    description: 'Portfolio case studies, CV download, and milestones.'
  },
  {
    id: 'projects',
    label: 'Projects',
    path: routes.projects,
    icon: 'layers',
    status: 'active',
    badge: 'Screen 4',
    description: 'Orbital celestial system nodes, dynamic project feed & links.'
  },
  {
    id: 'techhub',
    label: 'Tech Hub',
    path: routes.connections + '#tech-hub',
    icon: 'cpu',
    status: 'active',
    badge: 'Screen 5',
    description: 'Tech stack, dual-direction scrolling streams & curated link block.'
  }
];

export function getActiveRoutes() {
  return navItems.filter((item) => item.status === 'active');
}

export function getAllCategories() {
  return navItems;
}
