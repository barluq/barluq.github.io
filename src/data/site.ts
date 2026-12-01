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
    { label: 'About', href: '#about' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Method', href: '#method' },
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

  about: {
    eyebrow: '01 // about',
    title: 'Agents, with the brakes fitted.',
    lead: 'The interesting part is not the demo. It is what happens when the demo meets a hostile web page and a production database.',
    paragraphs: [
      'I design and build the whole path an agent needs to be useful: the model it runs on, the data it retrieves, the memory it keeps and the tools it can call.',
      'I spent nearly two decades building systems where a bad query, a leaked key or an unbounded loop has consequences. That instinct carries over to agents: scope the identity, constrain the input, log the decision, then try to break it.',
      'Sixteen years freelancing full-stack, including microservices at Be Microservice, solutions architecture at Česká televize and senior GIS engineering at Gisat. Barluq since 2024. BSc and MSc, University of Hradec Králové, 2013–2018.',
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
    eyebrow: '02 // open source',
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
    eyebrow: '03 // capabilities',
    title: 'What I take on.',
    lead: 'Focused freelance work, from the model to the tool call. Four parts of one system, built together and open where it counts.',
    items: capabilities,
  },

  method: {
    eyebrow: '04 // method',
    title: 'Build the fence before the agent.',
    lead: 'Prompt injection is a permissions problem wearing a language-model costume. This is the order I work in.',
    steps: methodSteps,
  },

  contact: {
    eyebrow: '05 // contact',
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
