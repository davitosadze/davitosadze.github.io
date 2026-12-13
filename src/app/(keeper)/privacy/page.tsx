import { pageMetadata } from '@/config/metadata';
import { privacyConfig } from '@/config/privacy';
import { PolicyPage } from '@/components/policy-page';
import { siteConfig } from '@/config/site';
export const metadata = {
  ...pageMetadata(
    'Privacy Policy – Balance Keeper',
    'Privacy information and data-practice disclosures for Balance Keeper.',
    '/privacy/',
  ),
  robots: { index: privacyConfig.verified && !!siteConfig.url, follow: true },
};
export default function PrivacyPage() {
  return (
    <PolicyPage
      config={privacyConfig}
      eyebrow="BALANCE KEEPER"
      backHref="/"
      backLabel="Back to the workshop"
    />
  );
}
