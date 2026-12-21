import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, FileText, Sparkles } from 'lucide-react';
import { profileData } from '../data/profile';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { AbstractSculpture3D } from './AbstractSculpture3D';
import { MagneticWrapper } from './MagneticWrapper';
import { PortraitFrame } from './PortraitFrame';

interface HeroSectionProps {
  introComplete: boolean;
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  introComplete,
  onOpenResume,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPreference();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const brandLetters = profileData.name.split('');

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 min-h-screen flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Top editorial meta bar */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={introComplete ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent-rose)]" />
            <span className="font-mono-label text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[var(--text-secondary)]">
              {profileData.roleTitle}
            </span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3.5 py-1.5 text-xs text-[var(--text-secondary)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-rose)]" />
            <span>{profileData.availabilityLabel}</span>
          </div>
        </motion.div>

        {/* Asymmetric editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left column: Typography & Narrative */}
          <motion.div
            style={reducedMotion ? undefined : { y: textY }}
            className="lg:col-span-7 flex flex-col"
          >
            {/* Brand oversized letter reveal */}
            <div className="overflow-hidden">
              <div className="flex items-baseline gap-4">
                <span className="font-serif-display text-[clamp(3.6rem,9vw,6.8rem)] font-light leading-[0.9] tracking-[-0.03em] text-[var(--text-primary)] flex">
                  {brandLetters.map((letter, i) => (
                    <motion.span
                      key={`${letter}-${i}`}
                      initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
                      animate={introComplete ? { y: '0%', opacity: 1 } : {}}
                      transition={{
                        duration: 0.75,
                        delay: 0.08 + i * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={i === brandLetters.length - 1 ? 'italic text-[var(--accent-rose)]' : ''}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
                <motion.span
                  initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                  animate={introComplete ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.35 }}
                  className="hidden sm:inline-block font-mono-label text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]"
                >
                  / Portfolio
                </motion.span>
              </div>
            </div>

            {/* Expressive Headline */}
            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={introComplete ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-serif-display text-[clamp(2.3rem,5.2vw,4.35rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] max-w-[18ch]"
            >
              Designing my journey <span className="italic text-[var(--accent-rose)]">through</span>{' '}
              technology.
            </motion.h1>

            {/* Tagline + Supporting note */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={introComplete ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl space-y-3"
            >
              <p className="text-base sm:text-lg font-medium text-[var(--text-primary)]">
                “{profileData.tagline}”
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {profileData.heroSupportingNote}
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={introComplete ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <MagneticWrapper>
                <a
                  href={profileData.primaryCta.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(profileData.primaryCta.href);
                  }}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--text-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg-primary)] shadow-sm transition-all hover:bg-[var(--accent-rose)] hover:text-[#FFFDF9]"
                >
                  <span>{profileData.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={profileData.secondaryCta.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(profileData.secondaryCta.href);
                  }}
                  className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/80 px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] backdrop-blur-sm transition-all hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
                >
                  <span>{profileData.secondaryCta.label}</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </MagneticWrapper>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-rose)] cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                <span>Resume</span>
              </button>
            </motion.div>

            {/* Subtle Portrait Placeholder Strip */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={introComplete ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 max-w-xs"
            >
              <PortraitFrame variant="compact" />
            </motion.div>
          </motion.div>

          {/* Right column: Custom Abstract 3D Sculpture */}
          <motion.div
            style={reducedMotion ? undefined : { y: sculptureY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={introComplete ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative h-[340px] sm:h-[430px] lg:h-[520px] w-full max-w-[520px] rounded-[2.5rem] border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-surface)]/85 via-[var(--accent-soft)]/35 to-[var(--bg-surface)]/65 backdrop-blur-sm overflow-hidden shadow-[0_30px_80px_-30px_var(--glow-pink)]">
              {/* Soft inner halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, var(--glow-pink) 0%, transparent 65%)',
                }}
              />

              {/* Three.js Canvas */}
              <AbstractSculpture3D />

              {/* Subtle editorial corner annotations */}
              <div className="pointer-events-none absolute top-5 left-6 right-6 flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
                <span>Fig. 01 — Interactive Form</span>
                <span>WebGL</span>
              </div>
              <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                <span>Move pointer to tilt</span>
                <span className="text-[var(--accent-rose)]">● Real-time</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
