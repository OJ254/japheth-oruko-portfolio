import type { Metadata } from 'next';

import { PageIntro } from '@/components/portfolio/page-intro';
import { ExperienceSection, TechStackSection } from '@/components/portfolio/sections';
import { ButtonLink } from '@/components/ui/button';
import { USER } from '@/data/user';
import { JsonLd } from '@/components/seo/json-ld';
import { breadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Experience',
  description:
    'Experience timeline for Japheth Oruko, including current PixeSci product, design, frontend, and full-stack portal work plus previous Ticet EDU delivery proof.',
  path: '/experience',
});

export default function ExperiencePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Experience', path: '/experience' },
        ])}
      />
      <div className="mx-auto max-w-5xl px-2 *:scroll-mt-20">
        <PageIntro
          kicker="Experience"
          title="Product design and frontend experience"
          body="I design and build products across research, design systems, and production React and Next.js. I’m open to full-time product design and frontend roles."
        />
        <div className="border-line flex flex-wrap gap-2 border-x p-4 sm:px-6">
          <ButtonLink variant="primary" href={`mailto:${USER.email}`}>Email Japheth</ButtonLink>
          <ButtonLink href={USER.resume} download>Download résumé</ButtonLink>
        </div>
        <Separator />
        <ExperienceSection />
        <Separator />
        <TechStackSection />
      </div>
    </>
  );
}

function Separator() {
  return <div className="h-8 border-x border-line bg-[repeating-linear-gradient(135deg,var(--portfolio-line)_0,var(--portfolio-line)_1px,transparent_1px,transparent_12px)]" />;
}
