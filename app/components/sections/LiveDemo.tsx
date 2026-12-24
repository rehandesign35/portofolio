import { Container } from "@/app/components/layout/Container";
import { projectsById } from "@/app/lib/projects";

export function LiveDemo() {
  return (
    <section id="demo" className="scroll-mt-20 py-12 sm:py-16">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Try the pricing assistant
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            Ask “What is the wattage of the XR-400 panel?” and look for the citation below the answer.
          </p>
          <a
            href={projectsById.pricing.href}
            className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent/90"
          >
            Open the live demo
          </a>
        </div>
      </Container>
    </section>
  );
}
