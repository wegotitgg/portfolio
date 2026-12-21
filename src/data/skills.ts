export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  span: 'wide' | 'tall' | 'standard';
  accent: 'blush' | 'rose' | 'cream' | 'charcoal';
  items: SkillItem[];
}

export interface FloatingTechToken {
  label: string;
  category: string;
}

/**
 * Centralized skills configuration.
 * These are generic editable sample skills without fabricated proficiency ratings.
 * Update or expand categories directly in this file.
 */
export const skillsConfig = {
  eyebrow: '02 — Capabilities & Toolkit',
  headline: 'Foundations across code, interface craft, and creative technology.',
  subcopy:
    'A modular toolkit spanning software fundamentals, modern web architecture, and interactive visual experimentation.',
  sampleNote: 'Editable toolkit configuration in src/data/skills.ts',
  floatingTokens: [
    { label: 'TypeScript', category: 'Programming' },
    { label: 'React', category: 'Web Development' },
    { label: 'Three.js', category: 'Creative Technology' },
    { label: 'Python', category: 'Programming' },
    { label: 'Tailwind CSS', category: 'Web Development' },
    { label: 'Framer Motion', category: 'Creative Technology' },
    { label: 'Git & GitHub', category: 'Tools' },
    { label: 'Figma', category: 'Tools' },
  ] as FloatingTechToken[],
  categories: [
    {
      id: 'programming',
      index: '01',
      title: 'Programming',
      subtitle: 'Core languages & problem solving',
      span: 'wide',
      accent: 'blush',
      items: [
        { name: 'Python', note: 'Scripting & fundamentals' },
        { name: 'C / C++', note: 'Data structures & logic' },
        { name: 'TypeScript', note: 'Typed application systems' },
        { name: 'JavaScript', note: 'Interactive web runtime' },
        { name: 'Java', note: 'Object-oriented design' },
        { name: 'SQL', note: 'Structured queries' },
      ],
    },
    {
      id: 'web-development',
      index: '02',
      title: 'Web Development',
      subtitle: 'Responsive & accessible interfaces',
      span: 'tall',
      accent: 'cream',
      items: [
        { name: 'React', note: 'Component architecture' },
        { name: 'Next.js', note: 'Full-stack routing' },
        { name: 'HTML5 & Semantic Markup', note: 'Accessible foundations' },
        { name: 'CSS3 & Tailwind CSS', note: 'Design systems' },
        { name: 'Node.js', note: 'Server tooling & APIs' },
        { name: 'REST APIs', note: 'Client-server integration' },
      ],
    },
    {
      id: 'creative-technology',
      index: '03',
      title: 'Creative Technology',
      subtitle: 'Motion, spatial 3D & expressive UI',
      span: 'standard',
      accent: 'rose',
      items: [
        { name: 'Three.js / WebGL', note: 'Real-time 3D scenes' },
        { name: 'Framer Motion', note: 'Choreographed transitions' },
        { name: 'Canvas & SVG Craft', note: 'Generative visuals' },
        { name: 'Creative Coding', note: 'Algorithmic aesthetics' },
      ],
    },
    {
      id: 'tools',
      index: '04',
      title: 'Tools & Workflow',
      subtitle: 'Collaboration, design & deployment',
      span: 'standard',
      accent: 'charcoal',
      items: [
        { name: 'Git & GitHub', note: 'Version control' },
        { name: 'Figma', note: 'Interface prototyping' },
        { name: 'Vite', note: 'Fast build tooling' },
        { name: 'Vercel', note: 'Edge deployment' },
        { name: 'Linux / CLI', note: 'Developer environment' },
      ],
    },
  ] as SkillCategory[],
};
