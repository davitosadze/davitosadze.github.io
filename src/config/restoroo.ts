import { getPlayStoreUrl, siteConfig } from './site';
import type { GameScreen } from './screenshots';

export const restorooConfig = {
  name: 'Restoroo',
  title: 'Restoroo: Clean & Restore',
  tagline: 'Clean. Restore. Relax.',
  description:
    'Wipe away grime, pick the right tool and bring 20 vintage finds back to life in Restoroo: Clean & Restore.',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.restoroo.game',
  // Set true once the Play Store listing is live.
  googlePlayEnabled: false,
  socialPreview: {
    image: '/images/restoroo/social-preview.jpg',
    width: 1024,
    height: 500,
    alt: 'Restoroo: Clean & Restore',
  },
};

export function getRestorooPlayUrl(): string | null {
  return getPlayStoreUrl({ ...siteConfig, ...restorooConfig });
}

const shot = (number: number, caption: string, title: string, alt: string): GameScreen => ({
  id: `restoroo-${number}`,
  caption,
  title,
  alt,
  src: `/images/restoroo/screen-0${number}.webp`,
  width: 1080,
  height: 1920,
});

export const restorooScreenshots: GameScreen[] = [
  shot(1, 'Before and after', 'Bring back the shine', 'A muddy red toy roadster, half restored'),
  shot(2, 'Tools', 'Pick the right tool', 'Cleaning the toy roadster with the toolbar below'),
  shot(3, 'Detail', 'Clean every groove', 'Cleaning a vinyl turntable with the spray'),
  shot(4, 'Polish', 'Polish away the tarnish', 'A brass microscope, half polished'),
  shot(5, 'Levels', 'Discover vintage finds', 'Level selection with restored items and stars'),
  shot(6, 'Results', 'Aim for three stars', 'Restoration complete screen with three stars'),
  shot(
    7,
    'Collection',
    'Grow your collection',
    'Collection shelf of restored and undiscovered items',
  ),
  shot(8, 'Home', 'What’s next?', 'Restoroo home screen with a vintage typewriter'),
];
