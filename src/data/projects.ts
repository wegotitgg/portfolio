export interface ProjectGalleryImage {
  src: string;
  caption?: string;
}

export interface ProjectDetails {
  overview: string;
  challenge?: string;
  solution?: string;
  highlights?: string[];
  role?: string;
  timeline?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  heroImage: string;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  details: ProjectDetails;
  galleryImages: ProjectGalleryImage[];
  featured?: boolean;
}

/**
 * Projects archive.
 * Intentionally empty until verified projects are added.
 *
 * To add a real project, push an object conforming to `ProjectItem` into `projects`.
 * Every entry automatically renders in the interactive bento showcase and unlocks
 * a dedicated cinematic detail page at `/projects/<slug>`.
 */
export const projects: ProjectItem[] = [];

export const projectsConfig = {
  eyebrow: '03 — Selected Work',
  headline: 'A curated stage awaiting its first chapters.',
  subcopy:
    'No placeholder case studies or fabricated work here — this exhibition architecture is built and ready for real projects as they ship.',
  emptyState: {
    badge: 'Archive Initialized · 0 Published Entries',
    title: 'The gallery is prepared.',
    description:
      'Every frame below represents a live bento slot wired to full case-study pages, interactive media galleries, source links, and live previews. Add a verified entry in src/data/projects.ts to publish instantly.',
    schemaPreviewTitle: 'Project Architecture Ready',
    supportedFields: [
      'Title & Category',
      'Hero & Thumbnail Media',
      'Technology Stack',
      'Case Study Storytelling',
      'Interactive Image Gallery',
      'GitHub & Live Demo Links',
    ],
    blueprintSlots: [
      {
        slotNumber: '01',
        label: 'Featured Flagship Slot',
        aspect: 'wide',
        spec: 'Supports 2-column editorial spread, hero media, interactive stack tags, and deep-dive narrative route.',
      },
      {
        slotNumber: '02',
        label: 'Creative Experiment Slot',
        aspect: 'square',
        spec: 'Designed for WebGL sketches, interactive prototypes, or creative coding studies.',
      },
      {
        slotNumber: '03',
        label: 'Engineering Build Slot',
        aspect: 'square',
        spec: 'Structured for full-stack applications, developer tools, or systems architecture write-ups.',
      },
    ],
  },
};
