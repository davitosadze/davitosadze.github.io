import { PolicyPage } from '@/components/policy-page';
import { pageMetadata } from '@/config/metadata';
import { restorooConfig } from '@/config/restoroo';
import { restorooPrivacyConfig } from '@/config/restoroo-privacy';

export const metadata = pageMetadata(
  'Privacy Policy – Restoroo',
  'How Restoroo: Clean & Restore handles information.',
  '/restoroo/privacy/',
  restorooConfig,
);

export default function RestorooPrivacyPage() {
  return (
    <PolicyPage
      config={restorooPrivacyConfig}
      eyebrow="RESTOROO: CLEAN & RESTORE"
      backHref="/restoroo/"
      backLabel="Back to Restoroo"
    />
  );
}
