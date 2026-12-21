import React from 'react';
import { profileData } from '../data/profile';

interface PortraitFrameProps {
  variant?: 'compact' | 'editorial';
  className?: string;
}

/**
 * Displays Gargi's portrait when supplied in `src/data/profile.ts`,
 * or an intentional, minimal editorial frame placeholder without generic stock imagery.
 */
export const PortraitFrame: React.FC<PortraitFrameProps> = ({
  variant = 'editorial',
  className = '',
}) => {
  const { src, alt, placeholderLabel, placeholderHint } = profileData.portrait;

  if (src) {
    return (
      <div
        className={`relative overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${
          variant === 'compact' ? 'rounded-2xl' : 'rounded-[1.75rem]'
        } ${className}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        aria-label={alt}
        className={`group relative flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3.5 py-2.5 backdrop-blur-sm ${className}`}
      >
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-strong)]/70 bg-gradient-to-br from-[var(--accent-soft)] via-[var(--bg-elevated)] to-[var(--bg-surface)]">
          <svg
            viewBox="0 0 48 48"
            className="h-full w-full opacity-75"
            aria-hidden="true"
          >
            <circle cx="24" cy="18" r="7" fill="none" stroke="var(--accent-rose)" strokeWidth="1.2" />
            <path
              d="M11 40c1.8-6.5 6.8-10 13-10s11.2 3.5 13 10"
              fill="none"
              stroke="var(--accent-rose)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--accent-rose)]">
            {placeholderLabel}
          </p>
          <p className="truncate text-xs text-[var(--text-secondary)]">
            {placeholderHint}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={alt}
      className={`group relative overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 ${className}`}
    >
      {/* Subtle tonal architectural canvas */}
      <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-between overflow-hidden rounded-[1.35rem] border border-dashed border-[var(--border-strong)] bg-gradient-to-b from-[var(--accent-soft)]/55 via-[var(--bg-primary)] to-[var(--bg-elevated)] p-6 text-center">
        <div className="flex w-full items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
          <span>Slot 01</span>
          <span>4 : 5</span>
        </div>

        {/* Minimal abstract silhouette + monogram */}
        <div className="relative my-auto flex flex-col items-center">
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[var(--accent-rose)]/45 bg-[var(--bg-surface)]/75 shadow-inner">
            <div className="absolute inset-2 rounded-full border border-dashed border-[var(--border-strong)]" />
            <span className="font-serif-display text-5xl italic text-[var(--accent-rose)]">
              {profileData.monogram}
            </span>
          </div>
          <p className="mt-5 font-serif-display text-xl text-[var(--text-primary)]">
            {placeholderLabel}
          </p>
          <p className="mt-1 max-w-[21ch] text-xs leading-relaxed text-[var(--text-secondary)]">
            {placeholderHint}
          </p>
        </div>

        <div className="w-full border-t border-[var(--border-subtle)] pt-3 font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
          Replaceable Portrait Media
        </div>
      </div>
    </div>
  );
};
