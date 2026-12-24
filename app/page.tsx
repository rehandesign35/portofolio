import { Container } from "@/app/components/layout/Container";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { Hero } from "@/app/components/sections/Hero";
import { About } from "@/app/components/sections/About";
import { Projects } from "@/app/components/sections/Projects";
import { SystemDiagram } from "@/app/components/sections/SystemDiagram";
import { LiveDemo } from "@/app/components/sections/LiveDemo";
import { CaseStudies } from "@/app/components/sections/CaseStudies";
import { Contact } from "@/app/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Container>
          <section className="py-12 sm:py-16 lg:py-20">
            <Hero />
          </section>
        </Container>
        <CaseStudies />
        <LiveDemo />
        <SystemDiagram />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
