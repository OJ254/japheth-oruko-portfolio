import { GitHubActivity } from '@/components/portfolio/github-activity';
import { Overview, ProfileHeader } from '@/components/portfolio/profile';
import { SelectedWorkSection } from '@/components/portfolio/projects';
import {
  AboutSection,
  CapabilitiesSection,
  ContactSection,
  EducationSection,
  TechStackSection,
} from '@/components/portfolio/sections';
import { JsonLd } from '@/components/seo/json-ld';
import { profilePageJsonLd, websiteJsonLd } from '@/lib/seo';

export default function Home() {
  return (
    <>
      <JsonLd data={profilePageJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <div className='mx-auto max-w-5xl px-2 *:scroll-mt-20'>
        <ProfileHeader />
        <Separator />
        <SelectedWorkSection />
        <Separator />
        <Overview />
        <Separator />
        <GitHubActivity />
        <Separator />
        <AboutSection />
        <Separator />
        <TechStackSection />
        <Separator />
        <CapabilitiesSection />
        <Separator />
        <EducationSection />
        <Separator />
        <ContactSection />
      </div>
    </>
  );
}

function Separator() {
  return (
    <div className='border-line h-8 border-x bg-[repeating-linear-gradient(135deg,var(--portfolio-line)_0,var(--portfolio-line)_1px,transparent_1px,transparent_12px)]' />
  );
}
