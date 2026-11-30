import type { ExperienceCompany } from '@/types/portfolio';

export const experience: ExperienceCompany[] = [
  {
    company: 'PixeSci LTD',
    location: 'Albany County, New York (remote)',
    type: 'Scientific software',
    website: 'https://pixesci.com/',
    status: 'current',
    caseStudies: [
      { label: 'Application redesign', href: '/work#project-pixesci-application-experience' },
      { label: 'Design system', href: '/work#project-pixesci-design-system-figma' },
      { label: 'Contractors Portal', href: '/work#project-pixesci-contractors-portal' },
    ],
    roles: [
      {
        title: 'Lead Product Designer & Frontend Developer',
        duration: '2025 – present',
        summary:
          'Lead product design and frontend development for PixeSci’s quality management application, from version 2 to ongoing version 3 work. Also designed and built the public website, customer licensing portal, and Contractors Portal.',
        responsibilities: [
          'Lead design across eight delivery phases spanning governance, controlled AI, documents and training, equipment, laboratory materials and products, and traceability.',
          'Established the Figma design system and created wireframes, high-fidelity screens, component specifications, and interaction guidelines.',
          'Built the Contractors Portal end to end in Next.js for laboratories, clients, CROs, CDMOs, and CMOs. Designed testing request submission, review, queries, project acceptance, and invitations, with feedback for connected, stale, offline, and unauthorized sessions.',
          'Designed and implemented a pannable material and batch lineage map with depth controls, keyboard navigation, and print and PDF export for audit documentation.',
          'Used WCAG 2.2 to specify semantic structure, keyboard behavior, focus states, and WAI-ARIA for more than 40 components. Added Playwright end-to-end coverage for critical journeys.',
          'Led visual design for campaigns, product communications, and presentations using Canva and Adobe Photoshop.',
        ],
        achievements: [
          'Redesigned a key review workflow to take 40% fewer steps in usability walkthroughs covering 12 user personas.',
          'Built a frontend design system with 60+ reusable React components and 150+ tokens, reducing new-screen design time by 50% and UI inconsistencies found during design QA by 60%.',
          'Designed and built the public website and licensing portal in Next.js, including demo booking, portal authentication, license and seat management, email invitations, and seat activation. Organic traffic increased by 35% and demo requests by 25% within three months.',
          'Used Claude and Codex to translate 200+ Figma screens into React and Next.js interfaces using TypeScript, Tailwind CSS, shadcn/ui, and Radix, reducing design QA iterations per feature from three to one.',
        ],
      },
    ],
  },
  {
    company: 'Ticet EDU Limited',
    location: 'Nairobi, Kenya',
    type: 'EdTech startup / Remote',
    website: 'https://about.ticetedu.com/',
    status: 'previous',
    caseStudies: [
      { label: 'Learning platform frontend', href: '/work#project-ticet-edu-lxp-frontend' },
      { label: 'Design system', href: '/work#project-ticet-edu-design-system' },
    ],
    roles: [
      {
        title: 'Lead Product Designer & Frontend Developer',
        duration: 'July 2018 – December 2025 (frontend development from March 2020)',
        summary:
          'Led zero-to-one product design and frontend development as Ticet evolved from a personalized social-learning platform into a professional exam preparation experience. Owned discovery, UX strategy, information architecture, and interface design across web and native iOS and Android, and built responsive web experiences.',
        responsibilities: [
          'Organized professional exam syllabuses into qualifications, units, chapters, and learning outcomes. Designed course discovery and progress tracking around that structure.',
          'Designed Sogora, an AI tutor that guides learners with progressive hints, explanations, source attribution, and follow-up questions.',
          'Designed adaptive study plans around exam dates, available study time, and learner progress.',
          'Built assessment and revision interfaces for practice questions, flashcards, timed mock exams, question review, and mastery tracking.',
          'Built responsive interfaces with React, Next.js, TypeScript, Material UI, Tailwind CSS, and Redux Toolkit. Partnered with backend engineers to integrate REST and GraphQL services for authentication, course content, assessments, and progress.',
        ],
        achievements: [
          'Built a design system with 80+ reusable components and light and dark themes across 400+ high-fidelity web and mobile screens, cutting design-to-development handoff time by 40%.',
          'Used 25 user interviews and prototype testing to improve onboarding completion from 45% to 72% and task-flow efficiency by 25%.',
          'Improved frontend delivery workflows, contributing to a 30% reduction in development cycle time.',
          'Tested with more than 40 early users, improving tester satisfaction by 40% and reducing reported usability issues per release by 50%.',
          'Contributed to the earlier social-learning platform, which reached 25,000+ registered learners, 500+ content creators, and a 4.5-star app store rating.',
        ],
      },
      {
        title: 'Product Manager',
        duration: 'June 2023 – December 2025 (concurrent role)',
        summary:
          'Product Manager leading the end-to-end lifecycle of a zero-to-one digital learning platform serving learners, educators, and content creators. Owned roadmap strategy, backlog prioritization, MVP delivery, and stakeholder alignment.',
        responsibilities: [
          'Owned and prioritized roadmap, epics, and feature backlog.',
          'Translated business requirements and research into user stories, workflows, and acceptance criteria.',
          'Prioritized backlog with MoSCoW and impact-effort frameworks.',
          'Facilitated Agile ceremonies and requirements sessions.',
          'Bridged engineering, design, and business stakeholders.',
          'Made scope, timeline, and priority tradeoffs for MVP delivery.',
        ],
        achievements: [
          'Authored 400+ user stories with acceptance criteria, reducing mid-sprint requirement clarifications by 40%.',
          'Led roadmap prioritization for a cross-functional team of eight, contributing to 120+ MVP features over 30+ two-week sprints with 85% on-time sprint completion.',
        ],
      },
    ],
  },
];
