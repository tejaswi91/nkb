export const siteConfig = {
  company: {
    name: 'NKB Innovation',
    tagline: 'Marketing, Engineered for Growth.',
    email: 'hello@nkbinnovation.com',
    phone: '+1 (415) 555-0148',
    location: 'San Francisco • Global growth partner',
  },
  nav: [
    { label: 'Services', href: '/#services' },
    { label: 'Work', href: '/#work' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Portal', href: '/portal' },
    { label: 'Admin', href: '/admin' },
    { label: 'Contact', href: '/contact' },
  ],
  heroMetrics: [
    { value: '4.8x', label: 'Average ROAS lift' },
    { value: '86%', label: 'Retention rate' },
    { value: '28 days', label: 'Launch-to-scale cadence' },
  ],
  services: [
    {
      title: 'Performance Marketing',
      description: 'Paid search, social, and lifecycle acceleration designed for measurable revenue growth.',
      icon: 'Rocket',
    },
    {
      title: 'Brand Systems',
      description: 'Positioning, design language, and campaign storytelling that sharpen market perception.',
      icon: 'Sparkles',
    },
    {
      title: 'Lifecycle Automation',
      description: 'Email, CRM, and lead nurturing flows built to convert interest into repeat purchase.',
      icon: 'Workflow',
    },
    {
      title: 'Analytics Intelligence',
      description: 'Dashboards, monitoring infrastructure, and executive visibility across the funnel.',
      icon: 'BarChart3',
    },
    {
      title: 'Conversion Design',
      description: 'Landing pages, experiments, and UX systems that remove friction and accelerate action.',
      icon: 'LayoutPanelTop',
    },
    {
      title: 'Retention Strategy',
      description: 'Growth loops that keep customers engaged, reduce churn, and increase lifetime value.',
      icon: 'ShieldCheck',
    },
  ],
  plans: [
    {
      name: 'Launch',
      price: '₹1.2k',
      cadence: '/mo',
      description: 'For early-stage businesses building acquisition momentum.',
      highlight: false,
      features: ['Conversion-focused landing pages', 'Monthly performance review', 'Google & Meta channel setup', 'Shared reporting dashboard'],
    },
    {
      name: 'Growth',
      price: '₹3.4k',
      cadence: '/mo',
      description: 'For scaling teams that need a full-funnel performance partner.',
      highlight: true,
      features: ['Everything in Launch', 'Creative testing frameworks', 'CRM automation', 'Quarterly roadmap and sprint planning'],
    },
    {
      name: 'Scale',
      price: '₹7.8k',
      cadence: '/mo',
      description: 'For multi-channel operators focused on compounding efficiency.',
      highlight: false,
      features: ['Executive analytics layer', 'Advanced experimentation stack', 'High-touch strategic support', 'Custom attribution and forecasting'],
    },
  ],
  caseStudies: [
    {
      name: 'Astra Labs',
      category: 'B2B SaaS',
      result: '+214% pipeline growth',
      summary: 'Brand repositioning and funnel optimization accelerated high-intent lead generation across outbound and paid channels.',
    },
    {
      name: 'Northstar Commerce',
      category: 'E-commerce',
      result: '3.1x ROAS',
      summary: 'Lifecycle automation and creative testing improved conversion quality while controlling acquisition spend.',
    },
    {
      name: 'Nova Health',
      category: 'Healthcare',
      result: '41% lower CAC',
      summary: 'Messaging redesign and tracking architecture increased efficient acquisition without sacrificing trust.',
    },
  ],
  testimonials: [
    {
      quote: 'NKB treated growth as an operating system, not just a marketing channel. We moved faster and with more conviction.',
      author: 'Mila Rowan',
      title: 'VP of Growth, Astra Labs',
    },
    {
      quote: 'Their blend of strategy, creative, and analytics gave our team the clarity we needed to scale responsibly.',
      author: 'Omar Chen',
      title: 'COO, Northstar Commerce',
    },
  ],
}
