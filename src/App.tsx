import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BackgroundSystem } from './components/BackgroundSystem';
import { CinematicIntro, shouldShowIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { ThemeProvider } from './context/ThemeContext';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

const AppRoutes: React.FC<{
  introComplete: boolean;
  onOpenResume: () => void;
}> = ({ introComplete, onOpenResume }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <HomePage introComplete={introComplete} onOpenResume={onOpenResume} />
          }
        />
        <Route
          path="/projects/:slug"
          element={<ProjectDetailPage onOpenResume={onOpenResume} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
};

export function App() {
  const [introComplete, setIntroComplete] = useState<boolean>(() => !shouldShowIntro());
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
          <BackgroundSystem />

          {!introComplete && (
            <CinematicIntro onComplete={() => setIntroComplete(true)} />
          )}

          <Navbar onOpenResume={() => setResumeOpen(true)} />

          <AppRoutes
            introComplete={introComplete}
            onOpenResume={() => setResumeOpen(true)}
          />

          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
