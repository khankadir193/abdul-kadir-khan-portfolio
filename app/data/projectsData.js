// Projects data (Independent projects outside employment)
export const projectsData = [
  {
    title: 'InsightAI – Multi-Tenant SaaS Analytics Dashboard',
    featured: true,
    description:
      'Built a multi-tenant React SaaS dashboard using Redux Toolkit, React Query, Tailwind CSS, Recharts, Supabase, and PostgreSQL.',
    highlights: [
      'Implemented authentication, RBAC, team invitations, and subscription tiers backed by Supabase Row Level Security (RLS) for strict multi-tenancy.',
      'Built Recharts analytics dashboards and activity logs with Redux Toolkit client state and React Query caching.',
    ],
    technologies: ['React.js', 'Redux Toolkit', 'React Query', 'Supabase'],
    link: 'https://ai-dasboard.vercel.app/',
    github: 'https://github.com/khankadir193/AI-dasboard',
    period: '2026',
  },
  {
    title: 'AI Help Desk – Full-Stack Support Platform',
    description:
      'Engineered an independent full-stack support platform in React and React Query with Node.js, Express.js, PostgreSQL, and Groq AI.',
    highlights: [
      'Implemented session authentication and role-based access across ticket workflows, assignment, comments, and status history.',
      'Built Express.js REST APIs and Groq AI integration for ticket classification, priority suggestions, response drafting, and summaries.',
    ],
    technologies: ['React.js', 'React Query', 'Node.js', 'PostgreSQL'],
    link: 'https://ai-help-desk-frontend-ten.vercel.app/',
    github: 'https://github.com/khankadir193/ai-help-desk-frontend',
    period: '2026',
  },
  {
    title: 'Portfolio Website',
    description:
      'Earlier React.js developer portfolio built independently with Styled Components and CSS3.',
    technologies: ['React.js', 'JavaScript', 'Styled Components', 'CSS3'],
    link: 'https://abdulkadirkhan786.netlify.app/',
    period: 'Aug 2023 – Oct 2023',
  },
  {
    title: 'Fitness App',
    description:
      'Exercise discovery web app built with React.js, Redux, Material UI, and RapidAPI search filtering.',
    technologies: ['React.js', 'Redux', 'Material UI', 'RapidAPI'],
    link: 'http://liftlifefitness.netlify.app/',
    period: 'Jun 2023 – Jul 2023',
  },
  {
    title: 'Quiz Application',
    description:
      'Interactive React.js and Redux quiz application with topic-based scoring and Bootstrap layout.',
    technologies: ['React.js', 'Redux', 'JavaScript', 'Bootstrap'],
    link: 'https://reactbrainchallenges.netlify.app/',
    period: 'Jun 2023 – Jul 2023',
  },
];
