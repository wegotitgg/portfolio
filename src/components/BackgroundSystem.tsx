import React from 'react';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

/**
 * Subtle multi-layered ambient backdrop:
 * 1. Soft blush/cream (or dusty-rose/charcoal) gradient mesh orbs
 * 2. Delicate floating architectural wireframe rings
 * 3. Fine editorial paper grain overlay
 */
export const BackgroundSystem: React.FC = () => {
  const reducedMotion = useReducedMotionPreference();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-right soft blush glow */}
      <div
        className={`absolute -top-36 -right-32 h-[34rem] w-[34rem] rounded-full blur-[120px] opacity-65 dark:opacity-35 transition-colors duration-700 ${
          reducedMotion ? '' : 'animate-mesh-slow'
        }`}
        style={{
          background:
            'radial-gradient(circle at center, var(--accent-blush) 0%, transparent 70%)',
        }}
      />

      {/* Mid-left warm cream / dusty rose ambient pool */}
      <div
        className={`absolute top-[38%] -left-40 h-[30rem] w-[30rem] rounded-full blur-[130px] opacity-45 dark:opacity-25 transition-colors duration-700 ${
          reducedMotion ? '' : 'animate-mesh-slow-reverse'
        }`}
        style={{
          background:
            'radial-gradient(circle at center, var(--accent-rose) 0%, transparent 72%)',
        }}
      />

      {/* Bottom-right closing atmospheric glow */}
      <div
        className={`absolute -bottom-44 right-[10%] h-[32rem] w-[32rem] rounded-full blur-[140px] opacity-50 dark:opacity-30 transition-colors duration-700 ${
          reducedMotion ? '' : 'animate-mesh-slow'
        }`}
        style={{
          background:
            'radial-gradient(circle at center, var(--accent-blush) 0%, transparent 72%)',
        }}
      />

      {/* Subtle architectural hairline rings floating in deep background */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14] dark:opacity-[0.09]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bg-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-rose)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--border-subtle)" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle
          cx="86%"
          cy="22%"
          r="210"
          fill="none"
          stroke="url(#bg-ring-grad)"
          strokeWidth="0.75"
          strokeDasharray="3 9"
        />
        <circle
          cx="12%"
          cy="68%"
          r="165"
          fill="none"
          stroke="url(#bg-ring-grad)"
          strokeWidth="0.75"
        />
      </svg>

      {/* Fine paper grain texture */}
      <div className="grain-overlay absolute inset-0 opacity-[0.045] dark:opacity-[0.06] mix-blend-multiply dark:mix-blend-screen" />
    </div>
  );
};
