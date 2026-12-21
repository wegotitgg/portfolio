export interface InterestItem {
  id: string;
  index: string;
  caption: string;
  subtitle: string;
  aspectRatio: 'tall' | 'square' | 'portrait' | 'wide';
  /**
   * Replace `null` with an image path in `/public/images/...` or URL.
   * When null, a bespoke editorial placeholder artwork renders without faking personal photos.
   */
  imageUrl: string | null;
  accentTone: 'blush' | 'cream' | 'rose' | 'charcoal';
  isPlaceholder: boolean;
}

/**
 * Personal Interests visual moodboard configuration.
 * All entries are explicitly marked as replaceable visual placeholders
 * so no unverified personal interests are implied.
 */
export const interestsConfig = {
  eyebrow: '05 — Visual Moodboard',
  headline: 'Curated frames & aesthetic studies.',
  subcopy:
    'An editorial Pinterest-inspired collage layout ready for personal photography, creative references, and visual inspiration.',
  placeholderNote:
    'Visual placeholders shown below — swap with personal imagery and captions in src/data/interests.ts.',
  items: [
    {
      id: 'frame-01',
      index: 'I',
      caption: 'Visual Frame 01',
      subtitle: 'Replaceable portrait moodboard slot',
      aspectRatio: 'tall',
      imageUrl: null,
      accentTone: 'blush',
      isPlaceholder: true,
    },
    {
      id: 'frame-02',
      index: 'II',
      caption: 'Visual Frame 02',
      subtitle: 'Editorial print or sketch slot',
      aspectRatio: 'square',
      imageUrl: null,
      accentTone: 'cream',
      isPlaceholder: true,
    },
    {
      id: 'frame-03',
      index: 'III',
      caption: 'Visual Frame 03',
      subtitle: 'Light, form & texture reference',
      aspectRatio: 'portrait',
      imageUrl: null,
      accentTone: 'rose',
      isPlaceholder: true,
    },
    {
      id: 'frame-04',
      index: 'IV',
      caption: 'Visual Frame 04',
      subtitle: 'Creative coding or studio snapshot',
      aspectRatio: 'square',
      imageUrl: null,
      accentTone: 'charcoal',
      isPlaceholder: true,
    },
    {
      id: 'frame-05',
      index: 'V',
      caption: 'Visual Frame 05',
      subtitle: 'Widescreen atmosphere frame',
      aspectRatio: 'wide',
      imageUrl: null,
      accentTone: 'blush',
      isPlaceholder: true,
    },
    {
      id: 'frame-06',
      index: 'VI',
      caption: 'Visual Frame 06',
      subtitle: 'Replaceable personal study slot',
      aspectRatio: 'portrait',
      imageUrl: null,
      accentTone: 'cream',
      isPlaceholder: true,
    },
  ] as InterestItem[],
};
