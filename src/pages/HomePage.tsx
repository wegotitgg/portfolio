import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '../components/AboutSection';
import { ActivitiesSection } from '../components/ActivitiesSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { InterestsSection } from '../components/InterestsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { SkillsSection } from '../components/SkillsSection';

interface HomePageProps {
  introComplete: boolean;
  onOpenResume: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  introComplete,
  onOpenResume,
}) => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <main className="relative z-10">
      <HeroSection introComplete={introComplete} onOpenResume={onOpenResume} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ActivitiesSection />
      <InterestsSection />
      <ContactSection onOpenResume={onOpenResume} />
      <Footer onOpenResume={onOpenResume} />
    </main>
  );
};
