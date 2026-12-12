import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { ServiceRows } from "@/components/home/ServiceRows";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Pixora — Design and engineering studio in Lisbon" },
  description: site.description,
  alternates: { canonical: "/" },
};

const featured = projects.slice(0, 4);
const quote = projects[0].testimonial!;

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Pixora",
    url: site.url,
    email: site.email,
    telephone: site.phone,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address[0],
      postalCode: "1200-066",
      addressLocality: "Lisboa",
      addressCountry: "PT",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <ClientMarquee />

      <section aria-labelledby="services-title" className="pt-28 md:pt-40">
        <Container>
          <SectionIntro
            id="services-title"
            title="Three disciplines, one team in the same room."
            lead="Strategy, design and code are made by the same people, so ideas survive the trip from the first sketch to the production build."
          />
          <ServiceRows />
        </Container>
      </section>

      <section aria-labelledby="work-title" className="pt-28 md:pt-40">
        <Container>
          <SectionIntro
            id="work-title"
            title="Recent work for teams we admire."
            lead="A fintech app, a fashion label, a clinic network and a roastery. Each project started with a business problem, not a mood board."
            action={
              <ButtonLink href="/work" variant="ghost" icon={<ArrowUpRight className="size-4" aria-hidden="true" />}>
                View all projects
              </ButtonLink>
            }
          />
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-12">
            {featured.map((project, i) => (
              <Reveal
                key={project.slug}
                className={
                  i % 3 === 0
                    ? "md:col-span-7"
                    : i === 1
                      ? "md:col-span-5 md:mt-32"
                      : "md:col-span-5"
                }
              >
                <ProjectCard project={project} size={i % 3 === 0 ? "large" : "default"} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-label="Client testimonial" className="pt-28 md:pt-40">
        <Container>
          <Reveal className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-2">
              <svg viewBox="0 0 48 36" className="w-14 text-violet" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M0 36V22C0 9.5 6.8 2.2 18.4 0l1.8 4.4C13.6 6.6 10.4 10.6 10 16h9v20H0Zm27.8 0V22c0-12.5 6.8-19.8 18.4-22L48 4.4C41.4 6.6 38.2 10.6 37.8 16h9v20h-19Z"
                />
              </svg>
            </div>
            <figure className="md:col-span-9">
              <blockquote className="font-display text-display-lg font-medium">
                <p>{quote.quote}</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-12 place-items-center rounded-full bg-[linear-gradient(135deg,var(--color-violet),var(--color-electric))] font-display font-semibold"
                >
                  FL
                </span>
                <span>
                  <span className="block font-medium">{quote.name}</span>
                  <span className="block text-haze">{quote.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
