export interface PersonalityCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface ProfileConfig {
  name: string;
  monogram: string;
  roleTitle: string;
  tagline: string;
  heroHeadline: string;
  heroSupportingNote: string;
  availabilityLabel: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  portrait: {
    /**
     * Replace `null` with a path in `/public` (e.g. '/images/gargi-portrait.jpg')
     * or a remote URL once your portrait is ready.
     */
    src: string | null;
    alt: string;
    placeholderLabel: string;
    placeholderHint: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    highlightPhrase: string;
    paragraphs: string[];
    editorialFootnote: string;
    personalityCards: PersonalityCard[];
  };
  resume: {
    /**
     * Place your PDF inside `/public/resume.pdf` and set `pdfUrl: '/resume.pdf'`
     * to enable live PDF preview & instant download.
     */
    pdfUrl: string | null;
    downloadFileName: string;
    placeholderStatus: string;
    placeholderSummary: string;
  };
  footer: {
    statement: string;
    copyrightOwner: string;
    locationPlaceholder: string;
  };
}

export const profileData: ProfileConfig = {
  name: 'Gargi',
  monogram: 'G',
  roleTitle: 'Creative Technologist',
  tagline: 'Exploring the intersection of technology and creativity',
  heroHeadline: 'Designing my journey through technology.',
  heroSupportingNote:
    'Computer science student crafting thoughtful interfaces, interactive systems, and expressive digital experiences.',
  availabilityLabel: 'Open to internships, collaborations & creative builds',
  primaryCta: {
    label: "Let's Connect",
    href: '#contact',
  },
  secondaryCta: {
    label: 'Explore My Work',
    href: '#projects',
  },
  portrait: {
    src: null,
    alt: 'Portrait placeholder for Gargi',
    placeholderLabel: 'Portrait Frame',
    placeholderHint: 'Add your photo in src/data/profile.ts',
  },
  about: {
    eyebrow: '01 — About Me',
    headline: 'Where structured engineering meets quiet editorial craft.',
    highlightPhrase: 'thoughtful digital experiences',
    paragraphs: [
      'A curious mind exploring how technology and creativity can come together to build meaningful experiences.',
      'Currently studying computer science while experimenting across web engineering, interactive motion, and visual systems — drawn to work that feels technically grounded yet human in its pacing and detail.',
      'This space is an evolving studio notebook: a place to document projects, sharpen craft, and connect with builders, designers, and teams shaping what comes next.',
    ],
    editorialFootnote:
      'Intro copy is editable in src/data/profile.ts — replace or expand anytime.',
    personalityCards: [
      {
        id: 'curiosity',
        index: 'A',
        title: 'Curiosity-First',
        subtitle: 'Exploring beyond templates',
        detail:
          'Drawn to asking why an interface feels alive — bridging algorithmic thinking with tactile visual storytelling.',
      },
      {
        id: 'craft',
        index: 'B',
        title: 'Intentional Detail',
        subtitle: 'Typography, rhythm & motion',
        detail:
          'Careful attention to whitespace, pacing, and responsive systems so every interaction feels calm and deliberate.',
      },
      {
        id: 'engineering',
        index: 'C',
        title: 'Systems Mindset',
        subtitle: 'Clean, maintainable architecture',
        detail:
          'Grounded in strong fundamentals, modular TypeScript patterns, and accessible web standards.',
      },
      {
        id: 'collaboration',
        index: 'D',
        title: 'Open to Build',
        subtitle: 'Internships & creative collabs',
        detail:
          'Eager to learn with multidisciplinary teams where design sensitivity and software engineering meet.',
      },
    ],
  },
  resume: {
    pdfUrl: null,
    downloadFileName: 'Gargi_Resume.pdf',
    placeholderStatus: 'Resume PDF slot ready',
    placeholderSummary:
      'No resume PDF has been attached yet. Drop your file at public/resume.pdf and set pdfUrl in src/data/profile.ts to activate live preview and one-click download.',
  },
  footer: {
    statement: 'Exploring the intersection of technology and creativity.',
    copyrightOwner: 'Gargi',
    locationPlaceholder: 'Computer Science & Creative Technology',
  },
};
