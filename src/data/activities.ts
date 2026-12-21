export type ActivityType =
  | 'Club'
  | 'Role'
  | 'Activity'
  | 'Event'
  | 'Contribution'
  | 'Achievement';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  organization: string;
  timeframe: string;
  description: string;
  /**
   * Optional path to a club/org logo image (e.g. '/images/org-logo.svg').
   * When null, an editable monogram emblem is rendered.
   */
  logoUrl: string | null;
  logoMonogram: string;
  span: 'wide' | 'standard';
  isPlaceholder: boolean;
}

/**
 * Activities & Extracurriculars configuration.
 * Currently holds replaceable placeholder slots — no invented roles, clubs, or achievements.
 */
export const activitiesConfig = {
  eyebrow: '04 — Activities & Community',
  headline: 'Campus chapters, collaborations & community presence.',
  subcopy:
    'A modular bento grid designed for club memberships, leadership roles, events, open-source contributions, and verified milestones.',
  placeholderNotice:
    'Replaceable slots — add verified memberships, roles, or events in src/data/activities.ts.',
  items: [
    {
      id: 'slot-club',
      type: 'Club',
      title: 'Student Organization / Technical Society',
      organization: 'Club Membership Slot',
      timeframe: 'Editable Timeframe',
      description:
        'Reserved for campus technical clubs, design collectives, or computer science societies once added.',
      logoUrl: null,
      logoMonogram: '01',
      span: 'wide',
      isPlaceholder: true,
    },
    {
      id: 'slot-role',
      type: 'Role',
      title: 'Leadership or Organizing Role',
      organization: 'Role Slot',
      timeframe: 'Editable Timeframe',
      description:
        'Space to highlight team coordination, workshop mentoring, or creative direction responsibilities.',
      logoUrl: null,
      logoMonogram: '02',
      span: 'standard',
      isPlaceholder: true,
    },
    {
      id: 'slot-event',
      type: 'Event',
      title: 'Hackathons, Talks & Workshops',
      organization: 'Event Slot',
      timeframe: 'Editable Timeframe',
      description:
        'Designed to chronicle collaborative sprints, community gatherings, and learning experiences.',
      logoUrl: null,
      logoMonogram: '03',
      span: 'standard',
      isPlaceholder: true,
    },
    {
      id: 'slot-contribution',
      type: 'Contribution',
      title: 'Community & Open-Source Contributions',
      organization: 'Contribution Slot',
      timeframe: 'Editable Timeframe',
      description:
        'Dedicated frame for community initiatives, shared resources, or verified milestones.',
      logoUrl: null,
      logoMonogram: '04',
      span: 'wide',
      isPlaceholder: true,
    },
  ] as ActivityItem[],
};
