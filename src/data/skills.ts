export const capabilities = [
  {
    title: 'Product discovery and UX strategy',
    body: 'Clarify product goals, users, constraints, and MVP scope so early teams can move from vague intent to buildable product direction.',
    artifact: 'Research notes, journeys, flows, opportunity maps, MVP scope.',
  },
  {
    title: 'UI/UX design',
    body: 'Design user-centered interfaces around real tasks, friction points, accessibility needs, and business outcomes.',
    artifact:
      'Wireframes, high-fidelity screens, prototypes, responsive states.',
  },
  {
    title: 'Design systems',
    body: 'Create reusable patterns, components, tokens, and interaction states that make product teams faster and more consistent.',
    artifact: 'Figma libraries, component specs, UI rules, handoff notes.',
  },
  {
    title: 'User stories and product documentation',
    body: 'Translate business goals and user needs into clear user stories, acceptance criteria, flows, and Jira/Confluence-ready documentation.',
    artifact: 'Epics, stories, acceptance criteria, backlog structure.',
  },
  {
    title: 'Frontend and portal development',
    body: 'Build polished, responsive React.js and Next.js interfaces with TypeScript, MUI, DaisyUI, shadcn/ui, Tailwind CSS, and practical server-side product workflows.',
    artifact:
      'Production-ready components, responsive pages, authenticated portal flows.',
  },
  {
    title: 'Claude and Codex workflow',
    body: 'Use Claude and Codex to accelerate product exploration, code generation, UI iteration, refactoring, debugging, and planning while keeping product judgment in control.',
    artifact:
      'Faster prototypes, cleaner refactors, implementation plans, debug paths.',
  },
] as const;

export const stackGroups = [
  {
    title: 'Product design & research',
    items: ['Product discovery', 'UX strategy', 'User interviews', 'Usability testing', 'Information architecture', 'User flows', 'Wireframing', 'High-fidelity UI', 'Prototyping', 'Responsive web and native iOS/Android design', 'A/B testing with Personyze and Mailchimp'],
  },
  {
    title: 'Design systems',
    items: ['Figma auto layout, variants, and components', 'Design tokens', 'Component libraries', 'Interaction states', 'Typography, color, and spacing', 'Storybook', 'Adobe XD', 'Photoshop', 'Illustrator (working knowledge)'],
  },
  {
    title: 'Frontend engineering',
    items: ['React.js', 'Next.js App Router, server components, and route handlers', 'TypeScript', 'JavaScript', 'HTML5 and CSS3', 'Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Material UI', 'DaisyUI', 'Redux Toolkit', 'Authentication, invitations, and licensing', 'REST and GraphQL integration', 'Data visualization', 'Playwright', 'Git'],
  },
  {
    title: 'Accessibility',
    items: ['WCAG 2.2 Level AA principles', 'WAI-ARIA', 'Semantic HTML', 'Keyboard navigation', 'Focus management', 'Accessible component specifications'],
  },
  {
    title: 'Product management',
    items: ['Roadmaps', 'PRDs and feature specifications', 'User stories and acceptance criteria', 'MoSCoW and impact-effort prioritization', 'MVP scoping', 'Stakeholder alignment', 'Agile and Scrum', 'Jira', 'Confluence'],
  },
  {
    title: 'AI-assisted building',
    items: ['Claude', 'OpenAI Codex', 'Cursor', 'UI exploration', 'Design-to-code', 'Debugging and refactoring', 'Documentation'],
  },
] as const;
