export const routes = {
  home: '/',
  about: '/pages/about/',
  projects: '/pages/projects/',
  showcase: '/pages/portfolio/',
  credentials: '/pages/certificates/',
  resumes: '/pages/resumes/',
  connections: '/pages/connections/',
  contact: '/pages/contact/',
  animations: '/pages/animations/',
};

export const pageTitles = {
  home: 'Home', about: 'About Me', projects: 'My Projects', showcase: 'My Portfolio',
  credentials: 'Certificates', resumes: 'Résumés', connections: 'Connections',
  contact: 'Get in Touch', animations: 'Animations Studio',
};

export const legacyRoutes = {
  '/about': routes.about,
  '/projects': routes.projects,
  '/showcase': routes.showcase,
  '/portfolio': routes.showcase,
  '/credentials': routes.credentials,
  '/certificates': routes.credentials,
  '/resumes': routes.resumes,
  '/social': routes.connections + '#social',
  '/pages/social': routes.connections + '#social',
  '/techhub': routes.connections + '#tech-hub',
  '/pages/tech': routes.connections + '#tech-hub',
  '/pages/techhub': routes.connections + '#tech-hub',
  '/connections': routes.connections,
  '/contact': routes.contact,
  '/animations': routes.animations,
  '/demo/animations': routes.animations,
};

function withoutTrailingSlash(path) {
  return path.replace(/\/+$/, '') || '/';
}

export function canonicalLocation({ pathname, search = '', hash = '' }) {
  const oldHashRoute = pathname === '/' && hash.startsWith('#/') && !hash.startsWith('#//')
    ? hash.slice(1).match(/^([^?#]*)(\?[^#]*)?(#.*)?$/)
    : null;
  const incomingPath = withoutTrailingSlash(oldHashRoute?.[1] ?? pathname);
  const target = Object.hasOwn(legacyRoutes, incomingPath)
    ? legacyRoutes[incomingPath]
    : Object.values(routes).find(route => withoutTrailingSlash(route) === incomingPath);
  if (!target) return null;

  const [path, section] = target.split('#');
  const targetSearch = oldHashRoute?.[2] ?? search;
  const targetHash = oldHashRoute ? (oldHashRoute[3] ?? '') : hash;
  const suffix = targetHash || (section ? '#' + section : '');
  return path + targetSearch + suffix;
}
