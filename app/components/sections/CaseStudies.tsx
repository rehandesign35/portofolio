import Image from "next/image";
import pricingAnswer from "@/public/pricing-answer.png";
import { Container } from "@/app/components/layout/Container";
import { projectsById } from "@/app/lib/projects";
import { SamCallMetrics } from "./SamCallMetrics";

const { pricing, sam } = projectsById;
const caseStudies = [
  {
    project: pricing,
    title: "Solar pricing assistant",
    description:
      "I built a document-ingestion and retrieval pipeline for solar specs, pricing, financing, and incentives. The assistant cites the documents it uses and can decline questions the documents do not cover.",
    result: "0 hallucinations across 40 evaluation queries",
    evidence:
      "The September 7, 2026 run covered 15 exact lookups, 15 synthesis questions, and 10 refusal cases. An automated judge compared answers with expected answers, and a separate check matched cited filenames against the expected sources. The run scored 14/15 on lookups, 12/15 on synthesis, and 29/29 on citations checked.",
    decision:
      "In the first run, the prompt’s example filename appeared verbatim in answers and citations scored 0/28. Supplying the actual filenames in the prompt raised the result to 29/29.",
    links: [
      { label: "Try the assistant", href: "#demo" },
      { label: "Evaluation results", href: pricing.repoHref + "/blob/main/docs/eval-results.md" },
      { label: "Example questions", href: pricing.repoHref + "/blob/main/eval/eval-set.json" },
      { label: "Scoring code", href: pricing.repoHref + "/blob/main/eval/run-eval.js" },
    ],
  },
  {
    project: sam,
    title: "Sam, solar lead voice agent",
    description:
      "I built a Vapi voice assistant that qualifies solar leads, handles common objections, and tests booking through a Vercel webhook. The webhook records call outcomes in Supabase.",
    result: null,
    decision:
      "Visitors initiate the public demo by phone or in their browser. The metrics dashboard exposes aggregate call data only.",
    links: [
      { label: "Try Sam", href: sam.href },
      { label: "Call metrics", href: "https://vapi-solar-webhook.vercel.app/dashboard.html" },
      { label: "Published snapshot", href: sam.repoHref + "/blob/4abbaf45b5b9c118b137fe7358c2852a6db018e9/README.md#real-metrics" },
    ],
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="scroll-mt-20 border-t border-surface-border py-12 sm:py-16">
      <Container>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Featured work
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {caseStudies.map(({ project, title, description, result, evidence, decision, links }) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="flex scroll-mt-24 flex-col rounded-lg border border-surface-border bg-surface p-5 sm:p-7"
            >
              <h3 className="font-display text-2xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-text-muted">{description}</p>
              {project.id === pricing.id && (
                <figure className="mt-5">
                  <Image
                    src={pricingAnswer}
                    alt="The live pricing assistant answers that Premium+Storage costs $43,700 before incentives and cites pricing-table.md."
                    sizes="(min-width: 1024px) 500px, 88vw"
                    className="h-auto w-full rounded-md border border-surface-border"
                  />
                  <figcaption className="mt-2 text-xs text-text-muted">
                    Live demo using GPT-OSS 120B. Source <code>pricing-table.md</code>.
                  </figcaption>
                </figure>
              )}
              {result === null ? (
                <SamCallMetrics />
              ) : (
                <p className="mt-5 border-t border-surface-border pt-5 font-mono text-sm leading-relaxed text-accent">
                  {result}
                </p>
              )}
              {evidence && <p className="mt-3 text-sm leading-relaxed text-text-muted">{evidence}</p>}
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{decision}</p>
              <div className="mt-auto flex flex-wrap gap-x-4 gap-y-3 pt-6 text-sm">
                {[...links, { label: "Source code", href: project.repoHref }].map(({ label, href }) =>
                  href && (
                    <a
                      key={label}
                      href={href}
                      className="underline decoration-text-muted/50 underline-offset-4 hover:text-accent"
                    >
                      {label}
                    </a>
                  ),
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
