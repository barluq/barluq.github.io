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

export interface Capability {
  label: string;
  title: string;
  description: string;
}

export interface MethodStep {
  title: string;
  description: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  meta: string;
  description: string;
}

export interface CompareColumn {
  label: string;
  status: string;
  points: string[];
}

export interface CompareSection {
  eyebrow: string;
  title: string;
  lead: string;
  bad: CompareColumn;
  good: CompareColumn;
  note: string;
}

export interface ContactDetail {
  label: string;
  value: string;
}

const capabilities: Capability[] = [
  {
    label: 'design',
    title: 'Agent architecture',
    description:
      'Planning loops, tool calling, hand-offs and human approval gates. Built to fail safely, not just to look clever in a demo.',
  },
  {
    label: 'retrieve',
    title: 'Retrieval & memory',
    description:
      'RAG over your own corpus: chunking, embeddings, hybrid search, citations, and memory with retention rules that mean something.',
  },
  {
    label: 'defend',
    title: 'Security & guardrails',
    description:
      'Agent threat models, scoped credentials, sandboxed execution, egress control and audit logs. The checks are code you can read, not a policy document.',
  },
  {
    label: 'operate',
    title: 'Open-weight operations',
    description:
      'Self-hosted inference, quantisation, caching, cost control and observability. Your model, your hardware, your exit plan.',
  },
];

const methodSteps: MethodStep[] = [
  {
    title: 'Map the blast radius',
    description:
      'What can the agent read, write, send and spend? Every tool gets an owner, a scope and a worst case.',
  },
  {
    title: 'Scope the identity',
    description:
      'Short-lived credentials, per-tool permissions, no shared root keys. The agent is a user, not the system.',
  },
  {
    title: 'Separate instructions from data',
    description:
      'Retrieved pages, emails and tool output are hostile until proven otherwise. Never let data become an instruction.',
  },
  {
    title: 'Sandbox the tools',
    description:
      'Isolated execution, allow-listed egress, rate limits, timeouts and a hard stop before anything destructive.',
  },
  {
    title: 'Watch it fail',
    description:
      'Traces, audit logs, an injection corpus and evals in CI. If you cannot see what it did, you cannot defend it.',
  },
];

export const site = {
  name: 'Lukas Bares',
  handle: 'barluq',
  title: 'Lukas Bares — secured agentic systems, freelance',
  description:
    'Freelance AI systems engineer building secured agentic systems on open-weight models: retrieval, memory, scoped tool access, open source and hard security boundaries.',
  url: 'https://barluq.com',
  email: 'lukas.bares@barluq.com',
  contactHref: 'mailto:lukas.bares@barluq.com?subject=Project%20enquiry%20from%20barluq.com',
  github: 'https://github.com/barluq',
  linkedin: 'https://www.linkedin.com/in/lukasbares/',
  repo: 'https://github.com/barluq/barluq.github.io',
  location: 'Prague, Czechia',
  tagline: 'Open weights, hard limits.',
  headerCta: 'Start a project',

  nav: [
    { label: 'Compare', href: '#compare' },
    { label: 'About', href: '#about' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Method', href: '#method' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  hero: {
    eyebrow: '[ open for freelance work ]',
    titleLead: 'Lukas',
    titleAccent: 'Bares',
    lead: 'I build agentic systems on open-weight models: retrieval, memory, tool access and the security boundaries that make them safe to use.',
    primaryCta: 'See what I build',
    secondaryCta: 'Start a project',
    terminal: {
      path: '~/barluq',
      lines: [
        { command: 'whoami', output: ['lukas bares'] },
        { command: 'cat role.txt', output: ['secured agentic systems'] },
        { command: 'ls ~/stack', output: ['models  retrieval  memory  guardrails  evals'] },
      ] satisfies TerminalLine[],
    },
  },

  ticker: [
    'Open source by default',
    'Open-weight models',
    'Agents with brakes',
    'Least privilege',
    'Retrieval that cites',
    'Self-hosted inference',
    'Evals before vibes',
    'Assume injection',
  ],

  compare: {
    eyebrow: '01 // compare',
    title: 'Two kinds of AI engineer.',
    lead: 'Anyone can get a model to write code. Shipping it into a production system is a different job.',
    bad: {
      label: 'bad_ai_engineer',
      status: 'demo',
      points: [
        'Treats `curl | sh` as a security review',
        'Has never drawn the architecture',
        'Pastes client data into a chat window',
        'Ships generated code unread',
        'Runs the agent as root on the host',
        'Frontier tokens for routine work',
        'Vendor-locked to a specific AI provider',
        'Thinks `AGENTS.md` is the documentation',
      ],
    },
    good: {
      label: 'good_ai_engineer',
      status: 'production',
      points: [
        'Two decades of cybersecurity and pentesting',
        'Understands large-scale systems',
        'Self-hosted, or a zero-retention provider',
        'Ships reviewed code, tests and docs',
        'Sandboxes it in a VM or container',
        'Budgets context and cost',
        'Open-weight models and open-source agents',
        'Docs that outlive the prompt',
      ],
    },
    note: 'The difference is not the model. It is the review, the scope and the exit plan.',
  } satisfies CompareSection,

  about: {
    eyebrow: '02 // about',
    title: 'Agents, with the brakes fitted.',
    lead: 'The interesting part is not the demo. It is what happens when the demo meets a hostile web page and a production database.',
    paragraphs: [
      'I design and build the whole path an agent needs to be useful: the model it runs on, the data it retrieves, the memory it keeps and the tools it can call.',
      'I spent nearly two decades building systems where a bad query, a leaked key or an unbounded loop has consequences. That instinct carries over to agents: scope the identity, constrain the input, log the decision, then try to break it.',
    ],
    principles: [
      {
        title: 'Own your stack',
        description:
          'Self-hosted inference, retrieval and memory. Your prompts, documents and logs stay on hardware you control.',
      },
      {
        title: 'Least privilege by default',
        description:
          'An agent is a user with a short leash: a scoped identity, a minimal tool list and no ambient authority.',
      },
      {
        title: 'Attack it before shipping',
        description:
          'Threat models, injection tests, evals and audit logs. If nobody has tried to break it, it is not secured.',
      },
    ] satisfies Principle[],
    toolbox: [
      {
        label: 'models',
        items: ['Llama', 'Qwen', 'Mistral', 'DeepSeek', 'vLLM', 'llama.cpp'],
      },
      {
        label: 'context',
        items: ['RAG', 'Embeddings', 'pgvector', 'Qdrant', 'Hybrid search', 'MCP'],
      },
      {
        label: 'defence',
        items: ['Scoped tools', 'Sandboxing', 'Egress rules', 'Injection tests', 'Evals', 'Audit logs'],
      },
    ] satisfies ToolboxGroup[],
  },

  openSource: {
    eyebrow: '03 // open source',
    title: 'Nothing security-critical should be a black box.',
    lead: 'Open source is how I make security claims checkable. If a component holds credentials, decides what an agent can touch or shapes the answer it gives, you should be able to read it.',
    commitments: [
      {
        title: 'Open weights',
        description:
          'Run the model on your own hardware, under a licence you can live with. Inspect the evals, swap the model, keep the system.',
      },
      {
        title: 'Open code',
        description:
          'Retrieval, the tool gateway, permission checks and audit hooks are yours to read, fork and repair. Security-critical code behind a closed lid is just a promise.',
      },
      {
        title: 'Open standards',
        description:
          'MCP, OpenAPI, OpenTelemetry, Postgres. Boring, documented interfaces so any part can be replaced without a rewrite.',
      },
    ] satisfies Principle[],
    closing: 'The test: if I disappear tomorrow, you can still run, audit and repair the system.',
  },

  capabilities: {
    eyebrow: '04 // capabilities',
    title: 'What I take on.',
    lead: 'Focused freelance work, from the model to the tool call. Four parts of one system, built together and open where it counts.',
    items: capabilities,
  },

  method: {
    eyebrow: '05 // method',
    title: 'Build the fence before the agent.',
    lead: 'Prompt injection is a permissions problem wearing a language-model costume. This is the order I work in.',
    steps: methodSteps,
  },

  timeline: {
    eyebrow: '06 // timeline',
    title: 'The turns.',
    lead: 'Not a CV. The points where the work changed shape, and what each one added.',
    entries: [
      {
        year: '2008',
        title: 'Went independent',
        meta: 'Freelance \u00b7 full-stack',
        description:
          'First contract, whole stack: front end, back end, servers and the conversations in between. Sixteen years of owning the problem end to end.',
      },
      {
        year: '2018',
        title: 'Went distributed',
        meta: 'Be Microservice \u00b7 microservices',
        description:
          'Split systems into services that could be deployed, observed and reasoned about separately. Learned where the seams belong.',
      },
      {
        year: '2019',
        title: 'Went on air',
        meta: '\u010cesk\u00e1 televize \u00b7 solutions architect',
        description:
          'Media workflows where downtime is not a rounding error. Architecture with a deadline and an audience.',
      },
      {
        year: '2022',
        title: 'Went spatial',
        meta: 'Gisat \u00b7 senior GIS engineer',
        description:
          'Vector and raster tiles, WebGL rendering, real-time tracking and a dozen external data feeds. Maps at a scale that punishes shortcuts.',
      },
      {
        year: '2024',
        title: 'Put my name on it',
        meta: 'Barluq \u00b7 founder',
        description:
          'Geospatial applications under my own company, working directly with the people who use them.',
      },
      {
        year: '2026',
        title: 'Went agentic',
        meta: 'Independent \u00b7 secured agentic systems',
        description:
          'Open-weight models, retrieval and memory, tool access and the fences around them. The same systems instinct, pointed at agents.',
      },
    ] satisfies TimelineEntry[],
    note: 'Some of these overlapped. The years mark when each turn started.',
    education: 'BSc and MSc, University of Hradec Králové, 2013\u20132018.',
  },

  contact: {
    eyebrow: '07 // contact',
    title: 'Bring me the awkward part.',
    lead: 'Freelance work for teams putting agents near real systems: architecture, retrieval, tool permissions and the security review that makes them shippable.',
    links: [
      {
        label: 'Email',
        value: 'lukas.bares@barluq.com',
        href: 'mailto:lukas.bares@barluq.com?subject=Project%20enquiry%20from%20barluq.com',
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/lukasbares',
        href: 'https://www.linkedin.com/in/lukasbares/',
      },
      {
        label: 'GitHub',
        value: 'github.com/barluq',
        href: 'https://github.com/barluq',
      },
    ] satisfies ContactLink[],
    details: [
      { label: 'Based in', value: 'Prague, Czechia' },
      { label: 'Working', value: 'Remote, CET' },
      { label: 'Engagements', value: 'Project or retainer' },
      { label: 'Handover', value: 'Source, evals, docs' },
    ] satisfies ContactDetail[],
    cta: 'Start a project',
  },
} as const;
