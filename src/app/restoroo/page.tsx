import Image from 'next/image';
import { ScreenshotGallery } from '@/components/gallery';
import { PlayButton } from '@/components/play-button';
import { getRestorooPlayUrl, restorooConfig, restorooScreenshots } from '@/config/restoroo';

const features = [
  {
    title: 'Nine cleaning tools',
    body: 'Scraper, spray, brushes, drills, squeegee, sponge and cloth each behave differently.',
  },
  {
    title: 'Twenty vintage finds',
    body: 'Restore clocks, cameras, a typewriter, a ship telegraph and more, one layer at a time.',
  },
  {
    title: 'Handle with care',
    body: 'Rough tools can scratch or overheat a surface. Spot the damage and repair it.',
  },
  {
    title: 'A collection that grows',
    body: 'Every restored item joins your shelf with its own short story.',
  },
];

export default function RestorooPage() {
  const url = getRestorooPlayUrl();
  return (
    <>
      <section className="resto-hero">
        <div>
          <h1>
            <Image
              src="/images/restoroo/logo.webp"
              alt={restorooConfig.title}
              width={420}
              height={420}
              preload
              className="resto-logo"
            />
          </h1>
          <p className="resto-tagline">{restorooConfig.tagline}</p>
          <p>
            Give old things a new life. Wipe away dirt, rust and tarnish with your finger and watch
            each treasure shine again.
          </p>
          <PlayButton name={restorooConfig.name} url={url} />
        </div>
        <Image
          src={restorooScreenshots[0].src}
          alt={restorooScreenshots[0].alt}
          width={1080}
          height={1920}
          preload
          sizes="(max-width: 800px) 80vw, 340px"
          className="resto-hero-shot"
        />
      </section>
      <section className="resto-features" aria-label="Features">
        {features.map((feature) => (
          <article key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.body}</p>
          </article>
        ))}
      </section>
      <ScreenshotGallery
        screens={restorooScreenshots}
        name={restorooConfig.name}
        lead="Mud, soot and tarnish on one side. A satisfying shine on the other."
        note="Select a screen for a closer look."
      />
    </>
  );
}
