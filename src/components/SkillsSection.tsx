import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Wrench } from 'lucide-react';
import { skillsConfig } from '../data/skills';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { Reveal } from './Reveal';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  programming: <Code2 className="h-4 w-4" />,
  'web-development': <Layers className="h-4 w-4" />,
  'creative-technology': <Cpu className="h-4 w-4" />,
  tools: <Wrench className="h-4 w-4" />,
};

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const reducedMotion = useReducedMotionPreference();

  return (
    <section
      id="skills"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-7">
              <span className="font-mono-label text-xs uppercase tracking-[0.26em] text-[var(--accent-rose)]">
                {skillsConfig.eyebrow}
              </span>
              <h2 className="mt-4 font-serif-display text-[clamp(2.2rem,4.4vw,3.65rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)]">
                {skillsConfig.headline}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {skillsConfig.subcopy}
              </p>
              <p className="mt-2 font-mono-label text-[11px] text-[var(--text-muted)]">
                {skillsConfig.sampleNote}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Floating Interactive Tech Tokens */}
        <Reveal delay={0.08}>
          <div className="mb-10 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className={`rounded-full border px-3.5 py-1.5 font-mono-label text-[11px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                activeCategory === null
                  ? 'border-[var(--accent-rose)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              All Focus Areas
            </button>

            {skillsConfig.floatingTokens.map((token, idx) => {
              const targetId = token.category.toLowerCase().replace(/\s+/g, '-');
              const isHighlighted = activeCategory === targetId;
              return (
                <motion.button
                  key={token.label}
                  type="button"
                  onClick={() =>
                    setActiveCategory((prev) => (prev === targetId ? null : targetId))
                  }
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          y: [0, idx % 2 === 0 ? -4 : 4, 0],
                        }
                  }
                  transition={
                    reducedMotion
                      ? undefined
                      : {
                          duration: 4.5 + (idx % 3) * 0.8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: idx * 0.25,
                        }
                  }
                  whileHover={{ scale: 1.04 }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isHighlighted
                      ? 'border-[var(--accent-rose)] bg-[var(--accent-rose)] text-[#FFFDF9]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] hover:border-[var(--accent-blush)]'
                  }`}
                >
                  {token.label}
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        {/* Categorized Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {skillsConfig.categories.map((category, idx) => {
            const colSpanClass =
              category.span === 'wide'
                ? 'md:col-span-7'
                : category.span === 'tall'
                ? 'md:col-span-5'
                : 'md:col-span-6';

            const isFocused =
              activeCategory === null || activeCategory === category.id;

            return (
              <Reveal key={category.id} delay={0.06 * idx} className={colSpanClass}>
                <motion.article
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() =>
                    setActiveCategory((prev) =>
                      prev === category.id ? null : category.id
                    )
                  }
                  className={`h-full rounded-[1.75rem] border p-6 sm:p-8 transition-all duration-300 cursor-pointer ${
                    isFocused
                      ? 'opacity-100 border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-rose)]/65 hover:shadow-[0_22px_50px_-28px_var(--glow-pink)]'
                      : 'opacity-45 border-[var(--border-subtle)] bg-[var(--bg-surface)]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[var(--accent-rose)]">
                        {category.index}
                      </span>
                      <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                        {category.subtitle}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--accent-soft)]/60 text-[var(--accent-rose)]">
                      {CATEGORY_ICONS[category.id] ?? <Code2 className="h-4 w-4" />}
                    </div>
                  </div>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="group/item flex flex-col justify-between rounded-xl border border-[var(--border-subtle)]/80 bg-[var(--bg-primary)]/55 px-4 py-3 transition-colors hover:border-[var(--accent-blush)] hover:bg-[var(--accent-soft)]/30"
                      >
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {item.name}
                        </span>
                        {item.note && (
                          <span className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                            {item.note}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
