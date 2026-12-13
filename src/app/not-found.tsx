import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <div className="not-found">
          <span className="eyebrow">A LITTLE OUT OF BALANCE</span>
          <h1>This page slipped away.</h1>
          <p>Let’s get you back to the workshop.</p>
          <Link href="/" className="contact-button">
            Back to Balance Keeper →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
