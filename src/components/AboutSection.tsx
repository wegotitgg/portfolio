import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<string>(
    profileData.about.personalityCards[0]?.id ?? ''
  );

  return (
    <section
      id="about"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12 sm:mb-16">
            <span className="font-mono-label text-xs uppercase tracking-[0.26em] text-[var(--accent-rose)]">
              {profileData.about.eyebrow}
            </span>
            <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
              Editorial Profile
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Portrait Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal delay={0.05}>
              <PortraitFrame variant="editorial" />
              <p className="mt-4 font-mono-label text-[11px] leading-relaxed text-[var(--text-muted)] px-1">
                {profileData.about.editorialFootnote}
              </p>
            </Reveal>
          </div>

          {/* Right Narrative & Interactive Personality Cards */}
          <div className="lg:col-span-7 flex flex-col">
            <Reveal delay={0.1}>
              <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--text-primary)]">
                {profileData.about.headline}
              </h2>
            </Reveal>

            <div className="mt-8 space-y-5 text-base sm:text-[1.0625rem] leading-[1.78] text-[var(--text-secondary)]">
              {profileData.about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.14 + index * 0.06}>
                  <p className={index === 0 ? 'text-lg sm:text-xl text-[var(--text-primary)] font-normal' : ''}>
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Interactive Personality Cards */}
            <Reveal delay={0.28}>
              <div className="mt-12 pt-10 border-t border-[var(--border-subtle)]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                    Creative Principles
                  </h3>
                  <span className="text-xs text-[var(--text-muted)]">
                    Select a card to focus
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {profileData.about.personalityCards.map((card) => {
                    const isSelected = selectedCard === card.id;
                    return (
                      <motion.button
                        key={card.id}
                        type="button"
                        onClick={() => setSelectedCard(card.id)}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.25 }}
                        aria-pressed={isSelected}
                        className={`text-left rounded-2xl border p-5 sm:p-6 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[var(--accent-rose)] bg-[var(--accent-soft)]/55 shadow-[0_14px_34px_-18px_var(--glow-pink)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[var(--accent-rose)]">
                            Principle {card.index}
                          </span>
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isSelected
                                ? 'text-[var(--accent-rose)] translate-x-0.5 -translate-y-0.5'
                                : 'text-[var(--text-muted)]'
                            }`}
                          />
                        </div>
                        <h4 className="mt-3 font-serif-display text-2xl font-medium text-[var(--text-primary)]">
                          {card.title}
                        </h4>
                        <p className="mt-0.5 text-xs font-medium text-[var(--accent-rose)]">
                          {card.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {card.detail}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
