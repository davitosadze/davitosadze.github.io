import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { Icon, type IconName } from '@/components/icons';
export type SupportCategory = { name: string; icon: IconName; content: string };

export function SupportContent({
  name,
  categories,
  backHref,
  backLabel,
  privacyHref,
  offline = false,
}: {
  name: string;
  categories: SupportCategory[];
  backHref: string;
  backLabel: string;
  privacyHref: string;
  offline?: boolean;
}) {
  return (
    <div className="document-page support-page">
      <Link className="back-link" href={backHref}>
        ← {backLabel}
      </Link>
      <div className="document-heading">
        <span className="eyebrow">A LITTLE HELP GOES A LONG WAY</span>
        <h1>
          {name} <em>Support</em>
        </h1>
        <p>Need help with {name}? We’re here to help.</p>
      </div>
      <div className="support-layout">
        <div>
          <h2 className="small-section-title">What can we help with?</h2>
          <div className="support-categories">
            {categories.map((category) => (
              <details key={category.name}>
                <summary>
                  <Icon name={category.icon} />
                  <span>{category.name}</span>
                  <span className="details-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{category.content}</p>
              </details>
            ))}
          </div>
          <section className="troubleshooting">
            <h2>A few things to try first</h2>
            <ol>
              <li>
                <strong>Restart the game.</strong> Close {name} and open it again.
              </li>
              <li>
                <strong>Check for an update.</strong> Make sure the latest version is installed.
              </li>
              <li>
                <strong>Restart your device.</strong> Then try opening the game again.
              </li>
              {!offline && (
                <li>
                  <strong>Check your connection.</strong> Some features may require internet
                  connectivity.
                </li>
              )}
            </ol>
          </section>
        </div>
        <aside className="support-contact" id="contact">
          <div className="contact-icon">
            <Icon name="mail" size={28} />
          </div>
          <h2>Contact Support</h2>
          <p>Tell us what’s happening. A little detail helps us understand the issue.</p>
          {siteConfig.supportEmail ? (
            <>
              <a className="contact-button" href={`mailto:${siteConfig.supportEmail}`}>
                <Icon name="mail" size={18} /> Email support <Icon name="arrow" size={18} />
              </a>
              <a className="support-email" href={`mailto:${siteConfig.supportEmail}`}>
                {siteConfig.supportEmail}
              </a>
            </>
          ) : (
            <div className="contact-pending">
              <strong>Support contact coming soon</strong>
              <p>Our email address will be available here before the game launches.</p>
            </div>
          )}
          <div className="bug-details">
            <h3>Reporting a bug?</h3>
            <p>Please include:</p>
            <ul>
              <li>Device model</li>
              <li>Android version</li>
              <li>{name} app version</li>
              <li>A description of the issue</li>
              <li>A screenshot or video, if possible</li>
            </ul>
          </div>
        </aside>
      </div>
      <div className="support-privacy">
        <Icon name="shield" />
        <p>
          Looking for information about privacy?{' '}
          <Link href={privacyHref}>Read our privacy policy</Link>.
        </p>
      </div>
    </div>
  );
}
