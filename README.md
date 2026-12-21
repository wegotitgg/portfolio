# Gargi | Creative Technologist

> *Exploring the intersection of technology and creativity.*

Personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Three.js**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Centralized Content Editing

All copy, links, skills, projects, activities, and media placeholders are stored in `src/data/`:

- `src/data/profile.ts` — Name, title, tagline, hero text, portrait photo, About Me narrative, and Resume PDF path
- `src/data/skills.ts` — Skill categories and floating tech tokens
- `src/data/projects.ts` — Project entries (automatically generates bento cards and `/projects/:slug` pages)
- `src/data/activities.ts` — Club memberships, roles, events, and contributions
- `src/data/interests.ts` — Visual moodboard frames and captions
- `src/data/socials.ts` — Email address and social profile URLs

## Deploying on Vercel

This repository includes `vercel.json` for client-side SPA routing (`/projects/:slug` and custom `404`). Import the repository in Vercel with the default Vite preset (`npm run build` → `dist`).
