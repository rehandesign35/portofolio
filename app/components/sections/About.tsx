"use client";

import { Container } from "@/app/components/layout/Container";

export function About() {
  return (
    <section className="py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm text-text-muted">About</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            About Rehan
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-text-muted">
            I&apos;m an AI engineering student based in Pakistan. I build voice agents, retrieval systems, and automated workflows, and I use evaluations and run data to see where they need work.
          </p>
        </div>
      </Container>
    </section>
  );
}
