import React from 'react';
import { motion } from 'framer-motion';
import { interestsConfig, InterestItem } from '../data/interests';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { Reveal } from './Reveal';

const ASPECT_CLASSES: Record<InterestItem['aspectRatio'], string> = {
  tall: 'aspect-[3/4]',
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  wide: 'aspect-[16/11]',
};

const TONE_BACKGROUNDS: Record<InterestItem['accentTone'], string> = {
  blush: 'from-[#F4DCE3] via-[#FAF5F0] to-[#E9C1CD] dark:from-[#3B2A30] dark:via-[#252323] dark:to-[#2E2126]',
  cream: 'from-[#FFFDF9] via-[#F2E9E1] to-[#E9DDD8] dark:from-[#2C2928] dark:via-[#222021] dark:to-[#322C2A]',
  rose: 'from-[#E5B8C6] via-[#F5E6EA] to-[#C9879B]/55 dark:from-[#472B35] dark:via-[#252323] dark:to-[#36242B]',
  charcoal: 'from-[#E7DED8] via-[#FAF5F0] to-[#D6C8C3] dark:from-[#1F1D1E] dark:via-[#2A2728] dark:to-[#3A3234]',
};

const EditorialPlaceholderArt: React.FC<{ item: InterestItem }> = ({ item }) => {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br p-5 sm:p-6 transition-transform duration-700 group-hover:scale-[1.03] ${
        TONE_BACKGROUNDS[item.accentTone]
      }`}
    >
      {/* Bespoke minimalist geometric line art per card */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45 dark:opacity-35"
      >
        {item.index === 'I' && (
          <>
            <circle cx="120" cy="110" r="64" fill="none" stroke="var(--accent-rose)" strokeWidth="1.2" />
            <ellipse cx="120" cy="110" rx="92" ry="34" transform="rotate(-24 120 110)" fill="none" stroke="var(--text-muted)" strokeWidth="0.9" />
          </>
        )}
        {item.index === 'II' && (
          <>
            <rect x="44" y="44" width="152" height="152" rx="76" fill="none" stroke="var(--accent-rose)" strokeWidth="1.1" />
            <path d="M44 120 H196 M120 44 V196" stroke="var(--border-strong)" strokeWidth="0.9" />
          </>
        )}
        {item.index === 'III' && (
          <>
            <path d="M40 180 Q120 35 200 180" fill="none" stroke="var(--accent-rose)" strokeWidth="1.4" />
            <path d="M55 190 Q120 75 185 190" fill="none" stroke="var(--text-muted)" strokeWidth="0.9" />
          </>
        )}
        {item.index === 'IV' && (
          <>
            <polygon points="120,38 196,178 44,178" fill="none" stroke="var(--accent-rose)" strokeWidth="1.1" />
            <circle cx="120" cy="132" r="28" fill="none" stroke="var(--text-muted)" strokeWidth="1" />
          </>
        )}
        {item.index === 'V' && (
          <>
            <path d="M20 120 C70 50, 170 190, 220 120" fill="none" stroke="var(--accent-rose)" strokeWidth="1.5" />
            <path d="M20 142 C70 72, 170 212, 220 142" fill="none" stroke="var(--text-muted)" strokeWidth="0.9" />
          </>
        )}
        {item.index === 'VI' && (
          <>
            <circle cx="96" cy="108" r="46" fill="none" stroke="var(--accent-rose)" strokeWidth="1.1" />
            <circle cx="144" cy="132" r="46" fill="none" stroke="var(--text-muted)" strokeWidth="1.1" />
          </>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
        <span>Plate {item.index}</span>
        <span>Placeholder</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center">
        <span className="font-serif-display text-5xl italic text-[var(--text-primary)]/45">
          {item.index}
        </span>
      </div>

      <div className="relative z-10 border-t border-[var(--border-strong)]/40 pt-3 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
        Replaceable Frame
      </div>
    </div>
  );
};

export const InterestsSection: React.FC = () => {
  const reducedMotion = useReducedMotionPreference();

  return (
    <section
      id="interests"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-7">
              <span className="font-mono-label text-xs uppercase tracking-[0.26em] text-[var(--accent-rose)]">
                {interestsConfig.eyebrow}
              </span>
              <h2 className="mt-4 font-serif-display text-[clamp(2.2rem,4.4vw,3.65rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)]">
                {interestsConfig.headline}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {interestsConfig.subcopy}
              </p>
              <p className="mt-2 font-mono-label text-[11px] text-[var(--text-muted)]">
                {interestsConfig.placeholderNote}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Pinterest-inspired asymmetric masonry collage */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {interestsConfig.items.map((item, idx) => (
            <Reveal key={item.id} delay={0.05 * idx} className="break-inside-avoid">
              <motion.figure
                whileHover={reducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 transition-all hover:border-[var(--accent-rose)]/70 hover:shadow-[0_22px_50px_-28px_var(--glow-pink)]"
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[1.1rem] ${
                    ASPECT_CLASSES[item.aspectRatio]
                  }`}
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.caption}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <EditorialPlaceholderArt item={item} />
                  )}
                </div>

                <figcaption className="px-2 pt-4 pb-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif-display text-xl font-medium text-[var(--text-primary)]">
                      {item.caption}
                    </span>
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--accent-rose)]">
                      {item.index}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {item.subtitle}
                  </p>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
