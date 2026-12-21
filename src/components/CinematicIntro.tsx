import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profileData } from '../data/profile';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

interface CinematicIntroProps {
  onComplete: () => void;
}

const INTRO_SESSION_KEY = 'gargi-intro-seen';

export function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

export function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // Ignore storage errors
  }
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotionPreference();
  const [visible, setVisible] = useState<boolean>(() => shouldShowIntro());

  const finishIntro = () => {
    markIntroSeen();
    setVisible(false);
  };

  useEffect(() => {
    if (!visible || reducedMotion) {
      markIntroSeen();
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      finishIntro();
    }, 2250);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        finishIntro();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, reducedMotion]);

  const letters = profileData.name.split('');

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="cinematic-intro"
          role="dialog"
          aria-label="Portfolio opening sequence"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            opacity: 0.98,
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between px-6 py-10 bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-hidden"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, var(--glow-pink) 0%, transparent 58%)',
            }}
          />

          {/* Top editorial index */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative z-10 flex w-full max-w-6xl items-center justify-between text-xs uppercase tracking-[0.26em] text-[var(--text-secondary)] font-mono-label"
          >
            <span>Portfolio Edition</span>
            <button
              type="button"
              onClick={finishIntro}
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-4 py-1.5 text-[11px] tracking-[0.2em] text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] cursor-pointer"
            >
              <span>Skip Intro</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </button>
          </motion.div>

          {/* Center animated serif typography */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="overflow-hidden py-2">
              <h1 className="font-serif-display text-[clamp(4.5rem,14vw,10.5rem)] font-light leading-[0.9] tracking-[-0.03em] flex">
                {letters.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ y: '115%', opacity: 0, rotateZ: 3 }}
                    animate={{ y: '0%', opacity: 1, rotateZ: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.12 + idx * 0.075,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={idx === letters.length - 1 ? 'italic text-[var(--accent-rose)]' : ''}
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>
            </div>

            {/* Expanding hairline divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 h-px w-48 origin-center bg-gradient-to-r from-transparent via-[var(--accent-rose)] to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75, ease: 'easeOut' }}
              className="mt-5 text-xs sm:text-sm uppercase tracking-[0.32em] text-[var(--text-secondary)]"
            >
              {profileData.roleTitle}
            </motion.p>
          </div>

          {/* Bottom progress line */}
          <div className="relative z-10 flex w-full max-w-xs flex-col items-center gap-3">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[var(--accent-rose)]"
              />
            </div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
              {profileData.tagline}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
