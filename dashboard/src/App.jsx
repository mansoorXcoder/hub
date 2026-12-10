import React, { lazy, Suspense } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/Toast';
import { PageBoundary, PageStatus } from './components/PageStatus';
import { canonicalLocation, legacyRoutes, routes } from './config/routes';
import { Dashboard } from './features/dashboard/Dashboard';
import { AboutSection } from './features/dashboard/ProfileSections';
import { ProjectsSection } from './features/dashboard/ProjectsSection';
import { ContactSection, CredentialsSection, NetworkSection, PortfolioSection } from './features/dashboard/Sections';

const WelcomePage = lazy(() => import('./features/welcome/WelcomePage')
  .then(module => ({ default: module.WelcomePage })));

const AnimationDemoPage = lazy(() => import('./features/animations/AnimationDemoPage')
  .then(module => ({ default: module.AnimationDemoPage })));

const pages = {
  home: <WelcomePage />,
  about: <AboutSection />,
  projects: <ProjectsSection />,
  showcase: <PortfolioSection />,
  credentials: <CredentialsSection page="certificates" />,
  resumes: <CredentialsSection page="resumes" />,
  connections: <NetworkSection />,
  contact: <ContactSection />,
  animations: <AnimationDemoPage />,
};

function PageLayout() {
  const location = useLocation();
  const canonical = canonicalLocation(location);
  if (canonical && canonical !== location.pathname + location.search + location.hash) {
    return <Navigate to={canonical} replace />;
  }

  const page = Object.keys(routes).find(key => routes[key] === location.pathname);
  return (
    <Dashboard page={page}>
      <PageBoundary key={location.pathname}>
        <Suspense fallback={<PageStatus type="loading" />}>
          <Outlet />
        </Suspense>
      </PageBoundary>
    </Dashboard>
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
