export type ProjectStatus = "launch-ready" | "early-testing";

export interface Project {
  id: string;
  number: string;
  name: string;
  oneLiner: string;
  stack: string[];
  metric: { value: string; label: string };
  feedsInto: string;
  limitation?: string;
  status: ProjectStatus;
  href?: string;
  repoHref: string;
}

export const projectsById = {
  "sam": {
    id: "sam",
    number: "01",
    name: "Sam (Voice Agent)",
    oneLiner: "Voice qualification and booking for solar leads.",
    stack: ["Vapi", "Twilio", "Node.js"],
    metric: { value: "59 calls", label: "in the September 2026 demo snapshot" },
    feedsInto: "Feeds into → Multi-Agent Follow-Up",
    status: "launch-ready",
    href: "https://vapi-solar-webhook.vercel.app/",
    repoHref: "https://github.com/rehandesign35/vapi-solar-webhook",
  },
  "follow-up": {
    id: "follow-up",
    number: "02",
    name: "Multi-Agent Follow-Up",
    oneLiner: "LangGraph.js supervisor routes and qualifies inbound leads.",
    stack: ["LangGraph.js", "OpenAI", "Supabase"],
    metric: { value: "1 lead", label: "tracked through pipeline" },
    feedsInto: "Feeds into → RAG Pricing Assistant",
    limitation: "The supervisor can misclassify short, valid replies.",
    status: "early-testing",
    href: "https://solar-lead-followup-agents-nine.vercel.app",
    repoHref: "https://github.com/rehandesign35/solar-lead-followup-agents",
  },
  "pricing": {
    id: "pricing",
    number: "03",
    name: "RAG Pricing Assistant",
    oneLiner: "Proposal & pricing chat grounded in company documentation.",
    stack: ["OpenAI", "pgvector", "Supabase"],
    metric: { value: "0 hallucinations", label: "across 40 queries in the September 2026 GPT-4o-mini evaluation" },
    feedsInto: "Feeds into → Compliance SDR",
    status: "launch-ready",
    href: "https://rag-pricing-assistant.vercel.app/",
    repoHref: "https://github.com/rehandesign35/rag-pricing-assistant",
  },
  "monitoring": {
    id: "monitoring",
    number: "04",
    name: "Autonomous Monitoring Agent",
    oneLiner: "Playwright-based site & price watcher on a cron loop.",
    stack: ["Playwright", "Supabase", "GitHub Actions"],
    metric: {
      value: "v1→v2",
      label: "redesign survived, zero code changes",
    },
    feedsInto: "Infrastructure layer",
    status: "launch-ready",
    limitation: "In the reported test, extraction accuracy was 4/7 and 2/5 alerts were false positives.",
    href: "https://dashboard-livid-six-87.vercel.app/",
    repoHref: "https://github.com/rehandesign35/Autonomous-Monitoring-",
  },
  "self-healing": {
    id: "self-healing",
    number: "05",
    name: "Self-Healing Pipeline",
    oneLiner: "n8n retry & dead-letter system for failed agent workflows.",
    stack: ["n8n", "Supabase", "Railway"],
    metric: { value: "89.4%", label: "retry success rate" },
    feedsInto: "Infrastructure layer",
    status: "launch-ready",
    href: "https://self-healing-system-swart.vercel.app",
    repoHref: "https://github.com/rehandesign35/Self-Healing-System",
  },
  "compliance": {
    id: "compliance",
    number: "06",
    name: "Compliance-Aware SDR",
    oneLiner: "Opt-out handling & compliance-test automation for outbound.",
    stack: ["OpenAI", "Supabase", "Twilio"],
    metric: { value: "6/6", label: "compliance tests passed" },
    feedsInto: "Feeds into → Ops/Security Monitor",
    status: "launch-ready",
    href: "https://compliance-ai-sdr.vercel.app",
    repoHref: "https://github.com/rehandesign35/Compliance-AI-SDR",
  },
  "signal-desk": {
    id: "signal-desk",
    number: "07",
    name: "Signal Desk",
    oneLiner: "Capstone dashboard monitoring voice and retry workflow logs.",
    stack: ["Next.js", "Supabase"],
    metric: { value: "<2s", label: "real-time detection latency" },
    feedsInto: "Monitors Sam and the retry pipeline",
    limitation: "48.5% of incidents in the reported run were false positives.",
    status: "launch-ready",
    href: "https://ops-security-log-monitoring-agent.vercel.app",
    repoHref: "https://github.com/rehandesign35/OpsSecurity-Log-Monitoring-Agent",
  },
} satisfies Record<string, Project>;

export const projects: Project[] = Object.values(projectsById);
