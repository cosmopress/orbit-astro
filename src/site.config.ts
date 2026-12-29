export const siteConfig = {
  title: 'Orbit',
  description: 'Plan projects, track tasks and share progress in one workspace for your team.',
  author: 'Orbit Team',
  url: 'https://example.com',
  lang: 'en',
  email: 'hello@example.com',
  appearance: {
    theme: 'dark',
    accent: 'violet',
    showThemeSwitch: true,
  },
  action: {
    text: 'Get started',
    href: '/pricing/',
  },
  notice: {
    enabled: false,
    text: 'New in Orbit — custom project views',
    href: '/changelog/',
  },
  home: {
    showPreview: true,
    showTestimonials: true,
    showIntegrations: true,
    questions: 3,
  },
  showcase: {
    mode: 'board',
    heading: 'Product launch',
    description: '',
    showBackground: true,
    image: '/images/board.webp',
    imageAlt: 'Orbit project board with tasks grouped by status',
    video: '/videos/tour.webm',
    codeTitle: 'example.js',
  },
  pricing: {
    currency: '$',
    annualByDefault: false,
    showComparison: true,
  },
  reading: {
    showReadingTime: true,
    showTags: true,
  },
};
