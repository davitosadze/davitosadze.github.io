// Checked against the Restoroo 1.0 Android source: no ads, analytics, accounts or purchases,
// progress in local storage, permissions INTERNET and VIBRATE, Android backup enabled.
// Update this file BEFORE shipping a version that changes any of that (for example, ADS_ENABLED).
import type { PolicyBlock, PrivacyConfig } from './privacy';

const p = (text: string): PolicyBlock => ({ type: 'p', text });
const list = (...items: string[]): PolicyBlock => ({ type: 'list', items });
const link = (url: string): PolicyBlock => ({ type: 'link', url });
const section = (title: string, ...blocks: PolicyBlock[]) => ({ title, blocks, verified: true });

export const restorooPrivacyConfig: PrivacyConfig = {
  verified: true,
  lastUpdated: '2026-12-13',
  intro: [
    p(
      'This Privacy Policy explains how information is handled when you use Restoroo: Clean & Restore (“Restoroo”, “the app”), a mobile cleaning game for Android.',
    ),
    p(
      'In short: Restoroo does not collect or share your personal data. It has no accounts, ads, analytics or in-app purchases.',
    ),
  ],
  sections: [
    section(
      'Information We Collect',
      p(
        'The app does not collect or transmit personal information. You do not need to provide a name, email address, phone number or any other details to play.',
      ),
    ),
    section(
      'Game Data Stored on Your Device',
      p('To keep your place in the game, Restoroo saves the following locally on your device:'),
      list(
        'Unlocked and completed levels',
        'Stars, best times and remaining surface damage',
        'Your collection of restored items',
        'Sound and haptics settings',
        'Simple play counters, such as the number of stages completed',
      ),
      p('This data stays on your device and is not sent to us.'),
    ),
    section(
      'Device Backup',
      p(
        'If backup is turned on for your Android device, Android may include Restoroo’s saved game data in the backup stored with your Google account. We cannot access that backup. You can manage it in your device and Google account settings.',
      ),
      link('https://policies.google.com/privacy'),
    ),
    section(
      'Permissions',
      p('Restoroo requests only these Android permissions:'),
      list(
        'Vibration, for haptic feedback while you play. You can turn haptics off in the game’s settings.',
        'Internet access, a standard permission for the web-based framework the game is built on. The game’s content is included in the app, and it does not send your data over the internet.',
      ),
      p(
        'The app does not request access to your location, camera, microphone, contacts, photos or files.',
      ),
    ),
    section(
      'Advertising, Analytics and Purchases',
      p(
        'Restoroo does not show advertisements, does not include analytics or tracking tools, does not use your advertising ID and does not offer in-app purchases.',
      ),
    ),
    section(
      'Google Play',
      p(
        'If you download the app from Google Play, Google processes information about the download and your device under its own privacy policy. Depending on your device settings, Google may show us aggregated statistics and anonymous crash reports, which we use only to fix problems and improve the game.',
      ),
      link('https://policies.google.com/privacy'),
    ),
    section(
      'Contacting Support',
      p(
        'If you email us, we receive your email address and whatever you include in your message. We use it only to answer you and fix the issue. You can ask us to delete the correspondence at any time.',
      ),
    ),
    section(
      'Data Sharing',
      p(
        'We do not sell personal information, and the app does not share your data with third parties.',
      ),
    ),
    section(
      'Children’s Privacy',
      p(
        'Restoroo does not knowingly collect personal information from anyone, including children. If you believe a child has sent us personal information, contact us and we will delete it.',
      ),
    ),
    section(
      'Data Retention and Deletion',
      p(
        'Saved game data remains on your device until you clear the app’s data or uninstall the app. A backup copy, if one exists, can be removed through your Google account’s backup settings. There is no Restoroo account to delete.',
      ),
    ),
    section(
      'Security',
      p(
        'Keeping data on your device limits what can be exposed. Its safety also depends on the security of your device and Google account, and no storage system is completely secure.',
      ),
    ),
    section(
      'Changes to This Privacy Policy',
      p(
        'If a future version of Restoroo changes how data is handled, for example by adding advertising, we will update this policy before that version is released and change the “Last updated” date.',
      ),
    ),
    section(
      'Contact',
      p(
        'If you have questions about this Privacy Policy or Restoroo’s privacy practices, contact:',
      ),
    ),
  ],
};
