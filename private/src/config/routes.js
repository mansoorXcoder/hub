export const routes = {
  home: '/',
  about: '/pages/about/',
  projects: '/pages/projects/',
  showcase: '/pages/portfolio/',
  credentials: '/pages/credentials/',
  connections: '/pages/connections/',
};

export const pageTitles = {
  home: 'Home', about: 'About Me', projects: 'My Projects', showcase: 'My Portfolio',
  credentials: 'Credentials', connections: 'Connections',
};

export const legacyRoutes = {
  '/about': routes.about,
  '/projects': routes.projects,
  '/showcase': routes.showcase,
  '/portfolio': routes.showcase,
  '/credentials': routes.credentials + '#certificates',
  '/certificates': routes.credentials + '#certificates',
  '/pages/certificates': routes.credentials + '#certificates',
  '/resumes': routes.credentials + '#resumes',
  '/pages/resumes': routes.credentials + '#resumes',
  '/social': routes.connections + '#social',
  '/pages/social': routes.connections + '#social',
  '/techhub': routes.connections + '#tech-hub',
  '/pages/tech': routes.connections + '#tech-hub',
  '/pages/techhub': routes.connections + '#tech-hub',
  '/connections': routes.connections,
};

function withoutTrailingSlash(path) {
  return path.replace(/\/+$/, '') || '/';
}

export function canonicalLocation({ pathname, search = '', hash = '' }) {
  const directoryPath = pathname.replace(/\/index\.html$/, '/');
  const oldHashRoute = directoryPath === '/' && hash.startsWith('#/') && !hash.startsWith('#//')
    ? hash.slice(1).match(/^([^?#]*)(\?[^#]*)?(#.*)?$/)
    : null;
  const incomingPath = withoutTrailingSlash(oldHashRoute?.[1] ?? directoryPath);
  const target = Object.hasOwn(legacyRoutes, incomingPath)
    ? legacyRoutes[incomingPath]
    : Object.values(routes).find(route => withoutTrailingSlash(route) === incomingPath);
  if (!target) return null;

  const [path, section] = target.split('#');
  const targetSearch = oldHashRoute?.[2] ?? search;
  const targetHash = oldHashRoute ? (oldHashRoute[3] ?? '') : hash;
  const defaultHash = section ? '#' + section : '';
  const suffix = path === routes.credentials && section ? defaultHash : targetHash || defaultHash;
  return path + targetSearch + suffix;
}
