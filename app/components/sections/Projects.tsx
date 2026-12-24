import { Container } from "@/app/components/layout/Container";
import { Card } from "@/app/components/ui/Card";
import { projects } from "@/app/lib/projects";

export function Projects() {
  const supportingProjects = projects.filter(
    ({ id }) => id !== "pricing" && id !== "sam",
  );

  return (
    <section id="work" className="scroll-mt-20 py-12 sm:py-16">
      <Container>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Supporting projects
        </h2>
        <p className="mt-3 max-w-xl text-text-muted">
          Follow-up, opt-out handling, monitoring, and recovery around the lead pipeline.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {supportingProjects.map((project) => (
            <Card key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
