import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { projects } from '../data/projects';

interface ProjectDetailPageProps {
  onOpenResume: () => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  onOpenResume,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="relative z-10 min-h-screen flex flex-col justify-between pt-32 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto my-auto max-w-2xl text-center py-20">
          <span className="font-mono-label text-xs uppercase tracking-[0.26em] text-[var(--accent-rose)]">
            Project Archive
          </span>
          <h1 className="mt-4 font-serif-display text-5xl sm:text-6xl font-normal text-[var(--text-primary)]">
            Case Study Not Found
          </h1>
          <p className="mt-4 text-base text-[var(--text-secondary)]">
            This project entry isn&apos;t published yet. Return to the portfolio showcase to explore available sections.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-rose)] hover:text-[#FFFDF9]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
        <Footer onOpenResume={onOpenResume} />
      </main>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 pt-28 sm:pt-36"
    >
      <article className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 pb-24">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-8">
          <span className="font-mono-label text-xs uppercase tracking-[0.26em] text-[var(--accent-rose)]">
            {project.category}
          </span>
          <h1 className="mt-4 font-serif-display text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[var(--text-primary)]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-rose)] hover:text-[#FFFDF9]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-rose)]"
              >
                <Github className="h-4 w-4" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </header>

        {/* Hero Media */}
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <img
            src={project.heroImage}
            alt={project.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Metadata & Storytelling */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-4 space-y-6 rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 h-fit">
            {project.details.role && (
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Role
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {project.details.role}
                </p>
              </div>
            )}
            {project.details.timeline && (
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Timeline
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {project.details.timeline}
                </p>
              </div>
            )}
            <div>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Technologies
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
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
          </aside>

          <div className="lg:col-span-8 space-y-8">
            <section>
              <h2 className="font-serif-display text-3xl text-[var(--text-primary)]">
                Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.details.overview}
              </p>
            </section>

            {project.details.challenge && (
              <section>
                <h2 className="font-serif-display text-3xl text-[var(--text-primary)]">
                  Challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.details.challenge}
                </p>
              </section>
            )}

            {project.details.solution && (
              <section>
                <h2 className="font-serif-display text-3xl text-[var(--text-primary)]">
                  Approach &amp; Solution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.details.solution}
                </p>
              </section>
            )}

            {project.details.highlights && project.details.highlights.length > 0 && (
              <section>
                <h2 className="font-serif-display text-3xl text-[var(--text-primary)]">
                  Highlights
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {project.details.highlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-base text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-rose)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* Gallery */}
        {project.galleryImages.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[var(--border-subtle)]">
            <h2 className="font-serif-display text-3xl text-[var(--text-primary)] mb-8">
              Visual Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.galleryImages.map((img, idx) => (
                <figure
                  key={idx}
                  className="overflow-hidden rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
                >
                  <img
                    src={img.src}
                    alt={img.caption ?? `${project.title} frame ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-[1rem] object-cover"
                  />
                  {img.caption && (
                    <figcaption className="px-2 pt-3 pb-1 text-xs text-[var(--text-secondary)]">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}
      </article>
      <Footer onOpenResume={onOpenResume} />
    </motion.main>
  );
};
