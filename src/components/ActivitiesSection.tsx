import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, Compass, Sparkles, Users } from 'lucide-react';
import { activitiesConfig, ActivityType } from '../data/activities';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { Reveal } from './Reveal';

const TYPE_ICONS: Record<ActivityType, React.ReactNode> = {
  Club: <Users className="h-4 w-4" />,
  Role: <Compass className="h-4 w-4" />,
  Activity: <Sparkles className="h-4 w-4" />,
  Event: <Calendar className="h-4 w-4" />,
  Contribution: <Sparkles className="h-4 w-4" />,
  Achievement: <Award className="h-4 w-4" />,
};

export const ActivitiesSection: React.FC = () => {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section
      id="activities"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-7">
              <span className="font-mono-label text-xs uppercase tracking-[0.26em] text-[var(--accent-rose)]">
                {activitiesConfig.eyebrow}
              </span>
              <h2 className="mt-4 font-serif-display text-[clamp(2.2rem,4.4vw,3.65rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)]">
                {activitiesConfig.headline}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {activitiesConfig.subcopy}
              </p>
              <p className="mt-2 font-mono-label text-[11px] text-[var(--text-muted)]">
                {activitiesConfig.placeholderNotice}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {activitiesConfig.items.map((item, index) => {
            const colSpan = item.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5';
            return (
              <Reveal key={item.id} delay={0.06 * index} className={colSpan}>
                <motion.article
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex h-full flex-col justify-between rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 transition-all hover:border-[var(--accent-rose)]/65 hover:shadow-[0_22px_50px_-28px_var(--glow-pink)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      {/* Editable Logo / Monogram Slot */}
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-strong)]/70 bg-gradient-to-br from-[var(--accent-soft)] to-[var(--bg-elevated)] font-serif-display text-lg italic text-[var(--accent-rose)]">
                          {item.logoUrl ? (
                            <img
                              src={item.logoUrl}
                              alt={`${item.organization} logo`}
                              className="h-full w-full object-contain p-1.5"
                            />
                          ) : (
                            <span>{item.logoMonogram}</span>
                          )}
                        </div>
                        <div>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[var(--accent-rose)]">
                            {TYPE_ICONS[item.type]}
                            <span>{item.type}</span>
                          </span>
                          <p className="mt-1 text-xs text-[var(--text-muted)]">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                        {item.timeframe}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif-display text-2xl sm:text-[1.75rem] font-medium leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-rose)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>

                  {item.isPlaceholder && (
                    <div className="mt-6 flex items-center justify-between border-t border-dashed border-[var(--border-subtle)] pt-3.5 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                      <span>Editable Slot</span>
                      <span>Unverified Placeholder</span>
                    </div>
                  )}
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
