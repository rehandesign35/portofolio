import { projectsById } from "@/app/lib/projects";

export function Hero() {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-medium text-text-muted">
        Rehan Rizwan · AI Engineer
      </p>
      <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.07] tracking-tight sm:text-5xl lg:text-6xl">
        Voice agents and retrieval systems for lead recovery
      </h1>
      <p className="mt-5 max-w-xl leading-relaxed text-text-muted sm:text-lg">
        Explore a solar pricing assistant that cites its sources and a voice
        agent that qualifies leads and tests appointment booking.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={projectsById.pricing.href}
          className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent/90"
        >
          Try the pricing assistant
        </a>
        <a
          href="/resume.pdf"
          download
          className="rounded-full border border-surface-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-surface"
        >
          Download résumé (PDF)
        </a>
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-muted">
        <li>September 2026 GPT-4o-mini evaluation · 0 hallucinations across 40 queries</li>
        <li>6/6 compliance tests passed, including opt-out handling</li>
      </ul>
    </div>
  );
}
