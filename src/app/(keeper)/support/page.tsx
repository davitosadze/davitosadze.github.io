import { pageMetadata } from '@/config/metadata';
import { SupportContent, type SupportCategory } from '@/components/support-content';
export const metadata = pageMetadata(
  'Support – Balance Keeper',
  'Get help with Balance Keeper gameplay, purchases, rewards and technical issues.',
  '/support/',
);
const categories: SupportCategory[] = [
  {
    name: 'Gameplay',
    icon: 'bottle',
    content:
      'Check each bottle’s target before placing a weight. Combine the available weights carefully, and use hints, undo or shuffle when you need a little help.',
  },
  {
    name: 'Purchases',
    icon: 'coins',
    content:
      'For a purchase issue, include the item name, the date and your Google Play order reference when contacting support. Never send payment card details or passwords.',
  },
  {
    name: 'Advertising / Rewards',
    icon: 'star',
    content:
      'If an advertising or reward issue occurs, describe what happened, the expected reward and the approximate time. Check your internet connection for features that require it.',
  },
  {
    name: 'Technical Issues',
    icon: 'hint',
    content:
      'Try the troubleshooting steps below. If the issue continues, include your device and app details so it can be investigated.',
  },
  {
    name: 'Feedback',
    icon: 'leaf',
    content:
      'Have a thought about a puzzle, a bottle design or your experience? Include as much detail as you like when contacting support.',
  },
];
export default function SupportPage() {
  return (
    <SupportContent
      name="Balance Keeper"
      categories={categories}
      backHref="/"
      backLabel="Back to the workshop"
      privacyHref="/privacy/"
    />
  );
}
