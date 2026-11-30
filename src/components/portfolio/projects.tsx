import Image from 'next/image';

import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  SectionKicker,
} from '@/components/ui/panel';
import { projects } from '@/data/projects';
import { ButtonLink } from '@/components/ui/button';

import { ProjectArchive } from './project-archive';

export function ProjectArchiveSection() {
  return (
    <Panel id='work'>
      <PanelHeader>
        <SectionKicker>Work</SectionKicker>
        <PanelTitle>
          Selected work spanning design systems, product design, frontend
          development, and product management.
        </PanelTitle>
      </PanelHeader>
      <PanelContent>
        <ProjectArchive projects={projects} />
      </PanelContent>
    </Panel>
  );
}

const selectedWork = [
  {
    id: 'pixesci-application-experience',
    proof: 'Redesigned a key review workflow to take 40% fewer steps in usability walkthroughs.',
  },
  {
    id: 'ticet-edu-lxp-frontend',
    proof: 'Built reusable learning interfaces in React and Next.js, contributing to a 30% shorter development cycle.',
  },
  {
    id: 'pixesci-contractors-portal',
    proof: 'Built testing requests, invitations, and collaboration workflows end to end in Next.js.',
  },
];

export function SelectedWorkSection() {
  return (
    <Panel id='selected-work'>
      <PanelHeader>
        <PanelTitle>Selected work</PanelTitle>
      </PanelHeader>
      <PanelContent className='space-y-5'>
        <div className='grid gap-4 md:grid-cols-3'>
          {selectedWork.map(({ id, proof }) => {
            const project = projects.find(item => item.id === id);
            if (!project) return null;

            const image = project.images[0];
            return (
              <article key={id} className='border-line bg-surface flex flex-col overflow-hidden rounded-md border'>
                <div className='border-line bg-background relative aspect-[16/10] border-b'>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes='(min-width: 1024px) 320px, (min-width: 768px) 33vw, 100vw'
                    className='object-contain'
                  />
                </div>
                <div className='flex flex-1 flex-col items-start gap-2 p-4'>
                  <h3 className='text-lg font-semibold'>{project.title}</h3>
                  <p className='text-muted-text text-sm'>{project.role.join(' · ')}</p>
                  <p className='mb-2 leading-relaxed'>{proof}</p>
                  <ButtonLink
                    className='mt-auto'
                    href={`/work#project-${id}`}
                    aria-label={`View case study for ${project.title}`}
                  >
                    View case study
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
        <ButtonLink href='/work'>View all work</ButtonLink>
      </PanelContent>
    </Panel>
  );
}
