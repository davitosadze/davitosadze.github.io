import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PlayButton } from '@/components/play-button';
import { pageMetadata } from '@/config/metadata';
import { getRestorooPlayUrl, restorooConfig } from '@/config/restoroo';
import { siteConfig } from '@/config/site';
import './restoroo.css';

export const metadata: Metadata = {
  ...pageMetadata(restorooConfig.title, restorooConfig.description, '/restoroo/', restorooConfig),
  icons: {
    icon: '/images/restoroo/favicon-32.png',
    apple: '/images/restoroo/icon-180.png',
  },
};

const links = [
  { name: 'Game', href: '/restoroo/' },
  { name: 'Privacy Policy', href: '/restoroo/privacy/' },
  { name: 'Support', href: '/restoroo/support/' },
  { name: 'Balance Keeper', href: '/' },
];

export default function RestorooLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="restoroo">
      <header className="resto-header">
        <Link href="/restoroo/" className="resto-brand">
          <Image src="/images/restoroo/icon-180.png" alt="" width={44} height={44} />
          Restoroo
        </Link>
        <nav aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.name}
            </Link>
          ))}
        </nav>
        <PlayButton compact name={restorooConfig.name} url={getRestorooPlayUrl()} />
      </header>
      <main id="main">{children}</main>
      <footer className="resto-footer">
        <span>
          © {new Date().getFullYear()} {restorooConfig.name}. All rights reserved.
        </span>
        <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
      </footer>
    </div>
  );
}
