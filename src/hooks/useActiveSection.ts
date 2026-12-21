import { useEffect, useState } from 'react';

export type NavSectionId = 'home' | 'about' | 'projects' | 'activities' | 'contact';

const SECTION_IDS: NavSectionId[] = ['home', 'about', 'projects', 'activities', 'contact'];

export function useActiveSection(enabled: boolean): NavSectionId {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  useEffect(() => {
    if (!enabled) return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return activeSection;
}
