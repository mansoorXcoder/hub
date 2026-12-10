import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/Toast';
import { routes } from './config/routes';
import { Dashboard } from './features/dashboard/Dashboard';
import { AnimationDemoPage } from './features/animations/AnimationDemoPage';

function AnimationPage() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return <main><AnimationDemoPage /></main>;
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Routes>
          <Route path={routes.animations} element={<AnimationPage />} />
          <Route path={routes.animationAlias} element={<AnimationPage />} />
          <Route path="/:section?" element={<Dashboard />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
