// Everything personal lives here. Edit this file to change the homepage text and links.

export const site = {
  name: 'Raghavendra Singh Chauhan',
  shortName: 'Raghav',
  title: 'Raghavendra Singh Chauhan · Backend & AI Systems Engineer',
  description:
    'Backend engineer building distributed systems and agentic AI. Ex-Deutsche Bank. Case studies, writing and work.',
  location: 'Gurugram, IN',
  timeZone: 'Asia/Kolkata',
  email: 'raghavendra.swe666@gmail.com',
  // Put a square photo at public/me.jpg and set this to '/me.jpg'. Until then the initials card shows.
  photo: '' as string,
  openToWork: true,
};

export const intro =
  "Hi, I'm Raghav. I build backend systems that move a lot of data reliably, and lately the agentic AI systems that sit on top of them. This is where I keep my work, my case studies and my writing.";

// Each item: text with an optional link. `href` makes the `link` words clickable.
export const summary: { text: string; link?: string; href?: string; after?: string }[] = [
  { text: 'Backend engineer: Java, Spring Boot, Kafka, distributed systems and agentic AI' },
  { text: 'Spent 2.5 years at', link: 'Deutsche Bank', href: 'https://www.db.com', after: 'on high-throughput JVM microservices' },
  { text: 'Built EDR and compliance-automation backends at Osto, a cybersecurity startup' },
  { text: 'Cleared the UPSC Civil Services Prelims 2025, top 1% of 800k+ candidates' },
  { text: 'B.Tech, IIEST Shibpur · based in Gurugram, India' },
  { text: 'I write essays at', link: 'raghavthinks', href: 'https://raghavthinks.substack.com', after: '' },
];

export const socials = [
  { label: 'Email', href: 'mailto:raghavendra.swe666@gmail.com', icon: 'mail' },
  { label: 'GitHub', href: 'https://github.com/Raghavendrapara', icon: 'github' },
  { label: 'LinkedIn', href: 'https://in.linkedin.com/in/raghavendra-singh-chauhan-474a7b155', icon: 'linkedin' },
  { label: 'Substack', href: 'https://raghavthinks.substack.com', icon: 'substack' },
  { label: 'RSS', href: '/rss.xml', icon: 'rss' },
] as const;

export const experience = [
  { when: '2026', org: 'Alignerr', role: 'Software Engineer (Contract)', note: 'Reviewed AI-generated code and technical writing for model training' },
  { when: '2026', org: 'Osto Cybersecurity', role: 'SDE-2', note: 'SQL evidence collectors, a DAG-based compliance model, EDR backend services' },
  { when: '2024–25', org: 'UPSC CSE', role: 'Sabbatical', note: 'Cleared Prelims 2025 (top 1%); Mathematics optional' },
  { when: '2021–23', org: 'Deutsche Bank', role: 'Software Engineer (Associate)', note: 'Data-ingestion microservices, monolith decomposition, JVM tuning, Hazelcast upgrade' },
];

// Writing that lives elsewhere (Substack etc.). Case studies are added automatically.
export const externalWriting: { title: string; href: string; date?: string }[] = [
  { title: 'Essays on life, the world and business', href: 'https://raghavthinks.substack.com' },
  { title: 'Alpha Engineering: lessons from building systems', href: 'https://alphaengineering.substack.com' },
];

// Projects without a case-study page yet. They show on the homepage after the case studies.
export const extraProjects: { name: string; blurb: string; href?: string }[] = [
  { name: 'AI Sales Intelligence', blurb: 'Agentic lead discovery and enrichment on LangGraph, FastAPI and Postgres' },
];
