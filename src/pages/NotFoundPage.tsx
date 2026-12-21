import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileData } from '../data/profile';
import { MagneticWrapper } from '../components/MagneticWrapper';

export const NotFoundPage: React.FC = () => {
  return (
    <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-28 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-xl"
      >
        <span className="font-mono-label text-xs uppercase tracking-[0.28em] text-[var(--accent-rose)]">
          {profileData.name} · Lost Coordinate
        </span>

        <h1 className="mt-4 font-serif-display text-[clamp(5.5rem,18vw,11rem)] font-light leading-[0.85] tracking-[-0.04em] text-[var(--text-primary)]">
          4<span className="italic text-[var(--accent-rose)]">0</span>4
        </h1>

        <p className="mt-6 font-serif-display text-2xl sm:text-3xl text-[var(--text-primary)]">
          This chapter hasn&apos;t been written yet.
        </p>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s bring you back to the main exhibition.
        </p>

        <div className="mt-9">
          <MagneticWrapper>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--text-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-rose)] hover:text-[#FFFDF9]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Home</span>
            </Link>
          </MagneticWrapper>
        </div>
      </motion.div>
    </main>
  );
};
