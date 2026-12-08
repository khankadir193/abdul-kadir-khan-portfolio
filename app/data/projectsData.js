// Projects data (Independent projects outside employment)
export const projectsData = [
  {
    title: 'InsightAI – Multi-Tenant SaaS Analytics Dashboard',
    featured: true,
    description:
      'Multi-tenant SaaS application demonstrating scalable React, Redux Toolkit, and React Query architecture backed by Supabase PostgreSQL security.',
    highlights: [
      'Enforced tenant data isolation with Supabase Row Level Security (RLS), authentication, RBAC, team invitations, and subscription management.',
      'Built reusable dashboard modules, notifications, AI-powered insights, and interactive Recharts visualizations.',
    ],
    technologies: ['React.js', 'Redux Toolkit', 'React Query', 'Supabase'],
    link: 'https://ai-dasboard.vercel.app/',
    github: 'https://github.com/khankadir193/AI-dasboard',
    period: '2026',
  },
  {
    title: 'AI Help Desk – Full-Stack Support Platform',
    description:
      'Independently built AI customer support platform combining React and React Query with Node.js, Express.js, and PostgreSQL.',
    highlights: [
      'Built session-based authentication and ADMIN, AGENT, and CUSTOMER workflows covering ticket lifecycle, assignments, comments, and activity history.',
      'Integrated Groq AI to automate ticket classification, priority recommendations, agent reply drafting, and conversation summaries.',
    ],
    technologies: ['React.js', 'React Query', 'Node.js', 'PostgreSQL'],
    link: 'https://ai-help-desk-frontend-ten.vercel.app/',
    github: 'https://github.com/khankadir193/ai-help-desk-frontend',
    period: '2026',
  },
];
