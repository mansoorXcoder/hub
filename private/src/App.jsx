import React, { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/Toast';
import { PageBoundary, PageStatus } from './components/PageStatus';
import { canonicalLocation, legacyRoutes, pageTitles, routes } from './config/routes';
import { profileConfig } from './data/profile';

const Dashboard = lazy(() => import('./features/dashboard/Dashboard').then(({ Dashboard }) => ({ default: Dashboard })));
const WelcomePage = lazy(() => import('./features/welcome/WelcomePage').then(({ WelcomePage }) => ({ default: WelcomePage })));
const AboutPage = lazy(() => import('./features/dashboard/ProfileSections').then(({ AboutSection }) => ({ default: AboutSection })));
const ProjectsPage = lazy(() => import('./features/dashboard/ProjectsSection').then(({ ProjectsSection }) => ({ default: ProjectsSection })));
const PortfolioPage = lazy(() => import('./features/dashboard/Sections').then(({ PortfolioSection }) => ({ default: PortfolioSection })));
const CredentialsPage = lazy(() => import('./features/credentials/CredentialsPage').then(({ CredentialsPage }) => ({ default: CredentialsPage })));
const ConnectionsPage = lazy(() => import('./features/dashboard/Sections').then(({ NetworkSection }) => ({ default: NetworkSection })));

const pages = {
  home: <WelcomePage />,
  about: <AboutPage />,
  projects: <ProjectsPage />,
  showcase: <PortfolioPage />,
  credentials: <CredentialsPage />,
  connections: <ConnectionsPage />,
};

function PagePosition({ page, pathname, hash, previousPath }) {
  useLayoutEffect(() => {
    const prior = previousPath.current;
    const pathChanged = prior !== pathname;
    previousPath.current = pathname;
    if (pathChanged) {
      document.querySelector('#dashboard-content, #welcome-main')?.focus({ preventScroll: true });
    }
    if (page === 'credentials' && !pathChanged) return;
    const anchor = hash && document.getElementById(hash.slice(1));
    if (anchor) anchor.scrollIntoView({ block: 'start', behavior: 'instant' });
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [page, pathname, hash, previousPath]);

  return null;
}

function PageLayout() {
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const canonical = canonicalLocation(location);
  const redirect = Boolean(canonical && canonical !== location.pathname + location.search + location.hash);
  const page = Object.keys(routes).find(key => routes[key] === location.pathname);
  useLayoutEffect(() => {
    if (!redirect) document.title = (pageTitles[page] || 'Page not found') + ' · ' + profileConfig.name;
  }, [page, redirect]);

  if (redirect) return <Navigate to={canonical} replace />;
  const content = (
    <PageBoundary key={location.pathname}>
      <Suspense fallback={<PageStatus type="loading" />}>
        <PagePosition page={page} pathname={location.pathname} hash={location.hash} previousPath={previousPath} />
        <Outlet />
      </Suspense>
    </PageBoundary>
  );

  return page === 'home' ? content : (
    <PageBoundary key="dashboard">
      <Suspense fallback={<PageStatus type="loading" />}>
        <Dashboard page={page}>{content}</Dashboard>
      </Suspense>
    </PageBoundary>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Routes>
          <Route element={<PageLayout />}>
            {Object.entries(pages).map(([page, element]) => <Route key={page} path={routes[page]} element={element} />)}
            {Object.keys(legacyRoutes).map(path => <Route key={path} path={path} />)}
            <Route path="*" element={<PageStatus type="missing" />} />
          </Route>
        </Routes>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
