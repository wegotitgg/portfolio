import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { socialsConfig } from '../data/socials';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 pt-16 pb-10 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Top utility row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-12 border-b border-[var(--border-subtle)]">
          <div className="max-w-md">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[var(--accent-rose)]">
              {profileData.roleTitle}
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {profileData.footer.statement}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-rose)] hover:text-[#FFFDF9] cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Oversized Typographic Wordmark */}
        <div className="py-10 sm:py-14 overflow-hidden">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-serif-display text-[clamp(4.5rem,18vw,13.5rem)] font-light leading-[0.82] tracking-[-0.04em] text-[var(--text-primary)] select-none">
              {profileData.name}
              <span className="italic text-[var(--accent-rose)]">.</span>
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
          <p>
            © {year} {profileData.footer.copyrightOwner}. {profileData.footer.locationPlaceholder}.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {socialsConfig.links.map((link) =>
              link.url ? (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--accent-rose)]"
                >
                  {link.label}
                </a>
              ) : (
                <span key={link.id} className="opacity-65">
                  {link.label}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
