export interface NavItem {
  label: string;
  href: string;
}

export interface TerminalLine {
  command: string;
  output: string[];
}

export interface Principle {
  title: string;
  description: string;
}

export interface ToolboxGroup {
  label: string;
  items: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  year: string;
  href: string;
  linkLabel: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export interface ContactDetail {
  label: string;
  value: string;
}

// Replace the placeholder projects below with real work. Each entry renders as
// a card; `href` can point at a repository, a live demo or a write-up.
const projects: Project[] = [
  {
    title: 'Nightshift',
    description:
      'A self-hosted control panel for the machines in my flat: backups, containers, cron jobs and the occasional 3 a.m. alert.',
    tags: ['Astro', 'TypeScript', 'Linux'],
    year: '2026',
    href: 'https://github.com/barluq',
    linkLabel: 'View source',
  },
  {
    title: 'Recon Notes',
    description:
      'Field notes on pentesting, OSINT and the unglamorous parts of security work. Written down so future me stops repeating mistakes.',
    tags: ['Security', 'OSINT', 'Writing'],
    year: '2025',
    href: 'https://github.com/barluq',
    linkLabel: 'Read notes',
  },
  {
    title: 'Atlas',
    description:
      'Geospatial experiments: tiles, terrain, remote sensing and too many opinions about map projections.',
    tags: ['GIS', 'Python', 'Data'],
    year: '2025',
    href: 'https://github.com/barluq',
    linkLabel: 'View source',
  },
  {
    title: 'Ghost CLI',
    description:
      'Small command-line tools that do one thing well and stay out of the way. Built for the terminal, not for a dashboard.',
    tags: ['Rust', 'CLI', 'Automation'],
    year: '2024',
    href: 'https://github.com/barluq',
    linkLabel: 'View source',
  },
];

export const site = {
  name: 'Lukas Bares',
  handle: 'barluq',
  title: 'Lukas Bares — builder, breaker, tinkerer',
  description:
    'Personal site of Lukas Bares: software, security and the occasional map. Free software, self-hosted things and experiments that should probably not be in production.',
  url: 'https://barluq.com',
  email: 'lukas.bares@barluq.com',
  contactHref: 'mailto:lukas.bares@barluq.com?subject=Hello%20from%20barluq.com',
  github: 'https://github.com/barluq',
  repo: 'https://github.com/barluq/barluq.github.io',
  location: 'Prague, Czechia',
  tagline: 'Builder, breaker, tinkerer.',

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  hero: {
    eyebrow: '[ open for interesting work ]',
    titleLead: 'Lukas',
    titleAccent: 'Bares',
    lead: 'I build things for the web, take them apart, and occasionally break into them on purpose. This is where the useful bits end up.',
    primaryCta: 'See projects',
    secondaryCta: 'Say hello',
    terminal: {
      path: '~/barluq',
      lines: [
        { command: 'whoami', output: ['lukas bares'] },
        { command: 'cat role.txt', output: ['builder / breaker / tinkerer'] },
        { command: 'ls ~/now', output: ['homelab  security  maps  side-projects'] },
      ] satisfies TerminalLine[],
    },
  },

  ticker: [
    'Free software',
    'Self-hosted',
    'Read the source',
    'Break things',
    'Ship it',
    'No trackers',
    'Stay curious',
    'Hack the planet',
  ],

  about: {
    eyebrow: '01 // about',
    title: 'Human behind the handle.',
    lead: 'I write software, test systems and map places. Usually in that order, sometimes all at once.',
    paragraphs: [
      'By day I work on web systems and security. By night I run a small homelab, contribute to open source and collect command-line tools I will definitely use one day.',
      'I care about software you can own, understand and repair. That means open standards, boring infrastructure and documentation that respects the reader.',
    ],
    principles: [
      {
        title: 'Free software first',
        description: 'Open formats and tools you can inspect, fork and keep running after the vendor disappears.',
      },
      {
        title: 'Own your stack',
        description: 'Self-hosted where it makes sense. Fewer dashboards, fewer subscriptions, more understanding.',
      },
      {
        title: 'Break it to fix it',
        description: 'The best way to trust a system is to attack it, break it on purpose and watch what fails.',
      },
    ] satisfies Principle[],
    toolbox: [
      {
        label: 'build',
        items: ['Astro', 'TypeScript', 'Node.js', 'Python', 'CSS'],
      },
      {
        label: 'run',
        items: ['Linux', 'Docker', 'Postgres', 'Caddy', 'Proxmox'],
      },
      {
        label: 'probe',
        items: ['Pentesting', 'OSINT', 'GIS', 'Networking'],
      },
    ] satisfies ToolboxGroup[],
  },

  projects: {
    eyebrow: '02 // projects',
    title: 'Things I built and broke.',
    lead: 'A short list of work, experiments and rabbit holes. More soon.',
    items: projects,
  },

  contact: {
    eyebrow: '03 // contact',
    title: "Let's compare notes.",
    lead: 'Have a project, a weird idea or a system that needs a second pair of eyes? My inbox is open.',
    links: [
      {
        label: 'Email',
        value: 'lukas.bares@barluq.com',
        href: 'mailto:lukas.bares@barluq.com?subject=Hello%20from%20barluq.com',
      },
      {
        label: 'GitHub',
        value: 'github.com/barluq',
        href: 'https://github.com/barluq',
      },
    ] satisfies ContactLink[],
    details: [
      { label: 'Based in', value: 'Prague, Czechia' },
      { label: 'Timezone', value: 'CET / UTC+1' },
      { label: 'Response time', value: 'Usually within a few days' },
    ] satisfies ContactDetail[],
    cta: 'Send an email',
  },
} as const;
