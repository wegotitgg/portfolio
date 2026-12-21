export interface SocialLinkItem {
  id: string;
  label: string;
  handlePlaceholder: string;
  /**
   * Populate with the real profile URL (e.g. 'https://github.com/username').
   * Leave `null` while in placeholder mode.
   */
  url: string | null;
  iconKey: 'github' | 'linkedin' | 'twitter' | 'instagram' | 'dribbble';
}

export interface SocialsConfig {
  eyebrow: string;
  headline: string;
  subcopy: string;
  email: {
    /**
     * Replace with Gargi's actual email address (e.g. 'gargi@domain.com').
     */
    address: string | null;
    placeholderDisplay: string;
    subjectLine: string;
  };
  links: SocialLinkItem[];
}

export const socialsConfig: SocialsConfig = {
  eyebrow: '06 — Contact',
  headline: "Let's Connect",
  subcopy:
    'Open to meaningful conversations around software internships, creative technology collaborations, freelance builds, and new ideas.',
  email: {
    address: null,
    placeholderDisplay: 'your.email@domain.com',
    subjectLine: 'Hello Gargi — Reaching out via your portfolio',
  },
  links: [
    {
      id: 'github',
      label: 'GitHub',
      handlePlaceholder: 'github.com/your-handle',
      url: null,
      iconKey: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handlePlaceholder: 'linkedin.com/in/your-profile',
      url: null,
      iconKey: 'linkedin',
    },
    {
      id: 'twitter',
      label: 'X / Twitter',
      handlePlaceholder: 'x.com/your-handle',
      url: null,
      iconKey: 'twitter',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handlePlaceholder: 'instagram.com/your-handle',
      url: null,
      iconKey: 'instagram',
    },
  ],
};
