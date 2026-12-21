import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Dribbble,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
} from 'lucide-react';
import { socialsConfig, SocialLinkItem } from '../data/socials';
import { MagneticWrapper } from './MagneticWrapper';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenResume: () => void;
}

const SOCIAL_ICONS: Record<SocialLinkItem['iconKey'], React.ReactNode> = {
  github: <Github className="h-4 w-4" />,
  linkedin: <Linkedin className="h-4 w-4" />,
  twitter: <Twitter className="h-4 w-4" />,
  instagram: <Instagram className="h-4 w-4" />,
  dribbble: <Dribbble className="h-4 w-4" />,
};

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const emailAddress = socialsConfig.email.address;
  const emailDisplay = emailAddress ?? socialsConfig.email.placeholderDisplay;
  const mailtoHref = emailAddress
    ? `mailto:${emailAddress}?subject=${encodeURIComponent(socialsConfig.email.subjectLine)}`
    : undefined;

  const handleCopyEmail = async () => {
    if (!emailAddress) return;
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-36 px-5 sm:px-8 lg:px-12 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-surface)] via-[var(--bg-surface)] to-[var(--accent-soft)]/50 p-7 sm:p-12 lg:p-16 shadow-[0_30px_90px_-40px_var(--glow-pink)]">
            {/* Soft radial highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-[90px] opacity-60"
              style={{
                background: 'radial-gradient(circle, var(--accent-blush) 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              {/* Left oversized editorial invitation */}
              <div className="lg:col-span-7">
                <span className="font-mono-label text-xs uppercase tracking-[0.26em] text-[var(--accent-rose)]">
                  {socialsConfig.eyebrow}
                </span>

                <h2 className="mt-5 font-serif-display text-[clamp(3.2rem,8.5vw,6.75rem)] font-light leading-[0.92] tracking-[-0.03em] text-[var(--text-primary)]">
                  Let&apos;s <span className="italic text-[var(--accent-rose)]">Connect</span>
                </h2>

                <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                  {socialsConfig.subcopy}
                </p>

                {/* Primary Email CTA + Copy */}
                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <MagneticWrapper>
                    {mailtoHref ? (
                      <a
                        href={mailtoHref}
                        className="group inline-flex items-center gap-3 rounded-full bg-[var(--text-primary)] px-6 py-3.5 text-sm font-medium text-[var(--bg-primary)] transition-all hover:bg-[var(--accent-rose)] hover:text-[#FFFDF9]"
                      >
                        <Mail className="h-4 w-4" />
                        <span>{emailDisplay}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : (
                      <div
                        title="Configure your email address in src/data/socials.ts"
                        className="inline-flex items-center gap-3 rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-primary)]/80 px-6 py-3.5 text-sm font-medium text-[var(--text-secondary)]"
                      >
                        <Mail className="h-4 w-4 text-[var(--accent-rose)]" />
                        <span>{emailDisplay}</span>
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--accent-rose)]">
                          Placeholder
                        </span>
                      </div>
                    )}
                  </MagneticWrapper>

                  {emailAddress && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-rose)] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent-rose)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-all hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] cursor-pointer"
                  >
                    <FileText className="h-4 w-4 text-[var(--accent-rose)]" />
                    <span>Resume Preview</span>
                  </button>
                </div>
              </div>

              {/* Right Interactive Contact & Social Links Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 p-5 sm:p-6 backdrop-blur-sm">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                      Social Channels
                    </span>
                    <span className="font-mono-label text-[10px] text-[var(--text-muted)]">
                      src/data/socials.ts
                    </span>
                  </div>

                  <ul className="mt-4 divide-y divide-[var(--border-subtle)]">
                    {socialsConfig.links.map((link) => {
                      const isConfigured = Boolean(link.url);
                      return (
                        <li key={link.id} className="py-3 first:pt-1 last:pb-1">
                          {isConfigured ? (
                            <a
                              href={link.url ?? '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center justify-between gap-3 rounded-lg py-1 transition-colors hover:text-[var(--accent-rose)]"
                            >
                              <div className="flex items-center gap-3">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] group-hover:border-[var(--accent-rose)] group-hover:text-[var(--accent-rose)]">
                                  {SOCIAL_ICONS[link.iconKey]}
                                </span>
                                <span className="text-sm font-medium">{link.label}</span>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-rose)]" />
                            </a>
                          ) : (
                            <div className="flex items-center justify-between gap-3 py-1 opacity-80">
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
                                  {SOCIAL_ICONS[link.iconKey]}
                                </span>
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-[var(--text-primary)]">
                                    {link.label}
                                  </p>
                                  <p className="truncate font-mono-label text-[11px] text-[var(--text-muted)]">
                                    {link.handlePlaceholder}
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                                Slot
                              </span>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
