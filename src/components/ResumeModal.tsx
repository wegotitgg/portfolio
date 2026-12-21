import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, X } from 'lucide-react';
import { profileData } from '../data/profile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { pdfUrl, downloadFileName, placeholderStatus, placeholderSummary } =
    profileData.resume;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl max-h-[88vh] flex-col overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4 sm:px-8 sm:py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent-rose)]">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h2
                    id="resume-modal-title"
                    className="font-serif-display text-2xl font-medium"
                  >
                    {profileData.name} — Curriculum Vitae
                  </h2>
                  <p className="font-mono-label text-[11px] text-[var(--text-muted)]">
                    {pdfUrl ? downloadFileName : placeholderStatus}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {pdfUrl ? (
                  <a
                    href={pdfUrl}
                    download={downloadFileName}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-medium text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-rose)] hover:text-[#FFFDF9]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-muted)]">
                    <Download className="h-3.5 w-3.5" />
                    <span>PDF Not Attached Yet</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-rose)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[var(--bg-primary)]/50">
              {pdfUrl ? (
                <div className="h-[64vh] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <iframe
                    src={pdfUrl}
                    title={`${profileData.name} Resume Preview`}
                    className="h-full w-full"
                  />
                </div>
              ) : (
                <div className="mx-auto flex max-w-2xl flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-14 sm:px-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--accent-rose)]/40 bg-[var(--accent-soft)] text-[var(--accent-rose)]">
                    <FileText className="h-7 w-7" />
                  </div>

                  <span className="mt-6 font-mono-label text-[11px] uppercase tracking-[0.22em] text-[var(--accent-rose)]">
                    {placeholderStatus}
                  </span>

                  <h3 className="mt-3 font-serif-display text-3xl font-normal text-[var(--text-primary)]">
                    Resume Preview &amp; Download Ready
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {placeholderSummary}
                  </p>

                  <div className="mt-8 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-left font-mono-label text-xs text-[var(--text-secondary)]">
                    <p className="text-[var(--text-muted)]">// Quick setup in src/data/profile.ts</p>
                    <p className="mt-1 text-[var(--text-primary)]">
                      pdfUrl: &apos;/resume.pdf&apos;
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
