import { SupportContent, type SupportCategory } from '@/components/support-content';
import { pageMetadata } from '@/config/metadata';
import { restorooConfig } from '@/config/restoroo';

export const metadata = pageMetadata(
  'Support – Restoroo',
  'Get help with Restoroo gameplay, saved progress and technical issues.',
  '/restoroo/support/',
  restorooConfig,
);

const categories: SupportCategory[] = [
  {
    name: 'Gameplay',
    icon: 'hint',
    content:
      'Watch for the tool marked Best on the toolbar. A poor tool cleans more slowly, and the label tells you what to try instead.',
  },
  {
    name: 'Surface damage',
    icon: 'spark',
    content:
      'Light scratches can be buffed out with the Microfibre cloth or Buff Drill. For heat haze, cool the spot with Spray first, then wipe it.',
  },
  {
    name: 'Saved progress',
    icon: 'star',
    content:
      'Progress is stored on your device. Clearing the app’s data or uninstalling it may remove your stars and collection.',
  },
  {
    name: 'Sound and vibration',
    icon: 'leaf',
    content:
      'Sound and haptics can be turned on or off in Settings. Also check your device’s media volume and vibration settings.',
  },
  {
    name: 'Feedback',
    icon: 'mail',
    content: 'Have an idea for an item to restore or a tool to try? Send it to us by email.',
  },
];

export default function RestorooSupportPage() {
  return (
    <SupportContent
      name={restorooConfig.name}
      categories={categories}
      backHref="/restoroo/"
      backLabel="Back to Restoroo"
      privacyHref="/restoroo/privacy/"
      offline
    />
  );
}
