import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { profileData } from '../data/profile';
import { useTheme } from '../context/ThemeContext';
import { NavSectionId, useActiveSection } from '../hooks/useActiveSection';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'activities', label: 'Activities' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const activeSection = useActiveSection(isHomePage);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: NavSectionId) => {
    setMobileOpen(false);
    if (!isHomePage) {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed top-4 sm:top-6 inset-x-0 z-40 flex justify-center px-4 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto flex w-full max-w-4xl items-center justify-between rounded-full border px-4 py-2 sm:px-5 sm:py-2.5 transition-all duration-500 backdrop-blur-md ${
            scrolled
              ? 'border-[var(--border-strong)] bg-[var(--bg-surface)]/86 shadow-[0_12px_40px_-14px_rgba(41,37,38,0.14)] dark:shadow-[0_12px_40px_-14px_rgba(0,0,0,0.55)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/72'
          }`}
        >
          {/* Typography-only brand wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-serif-display text-2xl sm:text-[1.65rem] font-medium tracking-tight text-[var(--text-primary)] hover:text-[var(--accent-rose)] transition-colors pl-1"
          >
            {profileData.name}
            <span className="text-[var(--accent-rose)]">.</span>
          </a>

          {/* Desktop pill links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isHomePage && activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                      isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-blush)]/45"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right actions: Resume quick trigger, Theme toggle, Mobile menu */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--accent-rose)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--accent-rose)]" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-primary)] transition-all hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'light' ? (
                  <motion.span
                    key="moon"
                    initial={{ rotate: -20, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 20, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={{ rotate: 20, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -20, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-primary)] transition-colors hover:border-[var(--accent-rose)] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile navigation overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-primary)]/98 backdrop-blur-xl px-6 py-8 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif-display text-3xl font-medium">
                {profileData.name}
                <span className="text-[var(--accent-rose)]">.</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto">
              <ul className="flex flex-col gap-4">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = isHomePage && activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + index * 0.05, duration: 0.4 }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`group flex items-baseline gap-4 py-1 font-serif-display text-4xl transition-colors ${
                          isActive
                            ? 'italic text-[var(--accent-rose)]'
                            : 'text-[var(--text-primary)] hover:text-[var(--accent-rose)]'
                        }`}
                      >
                        <span className="font-mono-label text-xs text-[var(--text-muted)]">
                          0{index + 1}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-6">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[var(--accent-rose)]" />
                  <span>View Resume</span>
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-secondary)] cursor-pointer"
                >
                  {theme === 'light' ? (
                    <>
                      <Moon className="h-4 w-4" />
                      <span>Dark</span>
                    </>
                  ) : (
                    <>
                      <Sun className="h-4 w-4" />
                      <span>Light</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[var(--text-muted)]">{profileData.tagline}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
