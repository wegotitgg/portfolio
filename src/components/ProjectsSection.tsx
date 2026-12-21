import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code, ExternalLink, FolderOpen, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects, projectsConfig } from '../data/projects';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { Reveal } from './Reveal';

export const ProjectsSection: React.FC = () => {
  const reducedMotion = useReducedMotionPreference();
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null);
  const hasProjects = projects.length > 0;

  return (
    <section
      id="projects"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-7">
              <span className="font-mono-label text-xs uppercase tracking-[0.26em] text-[var(--accent-rose)]">
                {projectsConfig.eyebrow}
              </span>
              <h2 className="mt-4 font-serif-display text-[clamp(2.2rem,4.4vw,3.65rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)]">
                {projectsConfig.headline}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {projectsConfig.subcopy}
              </p>
            </div>
          </div>
        </Reveal>

        {hasProjects ? (
          /* Interactive Bento Showcase when verified projects are populated */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {projects.map((project, index) => {
              const isWide = project.featured || index % 3 === 0;
              return (
                <Reveal
                  key={project.slug}
                  delay={0.05 * index}
                  className={isWide ? 'md:col-span-8' : 'md:col-span-4'}
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group block h-full rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden transition-all duration-500 hover:border-[var(--accent-rose)] hover:shadow-[0_26px_60px_-28px_var(--glow-pink)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)]">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-3.5 py-1 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--text-primary)] backdrop-blur-md">
                        {project.category}
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-rose)] transition-colors">
                            {project.title}
                          </h3>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-all group-hover:border-[var(--accent-rose)] group-hover:bg-[var(--accent-rose)] group-hover:text-[#FFFDF9]">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 font-mono-label text-[11px] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        ) : (
          /* Intentional Architectural Empty State */
          <div className="space-y-6">
            {/* Main Exhibition Stage Card */}
            <Reveal delay={0.08}>
              <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-10 lg:p-12">
                {/* Abstract geometric background linework */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-80 w-80 opacity-35 dark:opacity-20"
                  viewBox="0 0 300 300"
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="118"
                    fill="none"
                    stroke="var(--accent-rose)"
                    strokeWidth="0.9"
                    strokeDasharray="4 8"
                  />
                  <circle
                    cx="150"
                    cy="150"
                    r="82"
                    fill="none"
                    stroke="var(--accent-blush)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M32 150 L268 150 M150 32 L150 268"
                    stroke="var(--border-strong)"
                    strokeWidth="0.7"
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--accent-soft)]/60 px-3.5 py-1 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[var(--accent-rose)]">
                      <FolderOpen className="h-3.5 w-3.5" />
                      <span>{projectsConfig.emptyState.badge}</span>
                    </div>
                    <h3 className="mt-5 font-serif-display text-3xl sm:text-4xl font-normal text-[var(--text-primary)]">
                      {projectsConfig.emptyState.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {projectsConfig.emptyState.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 p-5 sm:p-6">
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                      <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[var(--text-primary)]">
                        {projectsConfig.emptyState.schemaPreviewTitle}
                      </span>
                      <Layers className="h-4 w-4 text-[var(--accent-rose)]" />
                    </div>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {projectsConfig.emptyState.supportedFields.map((field) => (
                        <li
                          key={field}
                          className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-rose)]" />
                          <span>{field}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Interactive Bento Blueprint Slots */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {projectsConfig.emptyState.blueprintSlots.map((slot, idx) => {
                const isWide = slot.aspect === 'wide';
                const isHovered = hoveredSlot === slot.slotNumber;
                return (
                  <Reveal
                    key={slot.slotNumber}
                    delay={0.1 + idx * 0.06}
                    className={isWide ? 'md:col-span-6' : 'md:col-span-3'}
                  >
                    <motion.div
                      onMouseEnter={() => setHoveredSlot(slot.slotNumber)}
                      onMouseLeave={() => setHoveredSlot(null)}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      transition={{ duration: 0.3 }}
                      className="group relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/75 p-6 transition-colors hover:border-[var(--accent-rose)]"
                    >
                      {/* Subtle abstract tonal wash */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                          isHovered ? 'opacity-100' : 'opacity-40'
                        }`}
                        style={{
                          background:
                            'radial-gradient(circle at 85% 18%, var(--accent-soft) 0%, transparent 58%)',
                        }}
                      />

                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[var(--accent-rose)]">
                          Frame {slot.slotNumber}
                        </span>
                        <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                          <Code className="h-3.5 w-3.5" />
                          <ExternalLink className="h-3.5 w-3.5" />
                        </div>
                      </div>

                      <div className="relative z-10 my-auto py-5">
                        <h4 className="font-serif-display text-2xl font-medium text-[var(--text-primary)]">
                          {slot.label}
                        </h4>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                          {slot.spec}
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        <span>Awaiting entry</span>
                        <span className="text-[var(--accent-rose)]">src/data/projects.ts</span>
                      </div>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
