import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCover } from "@/components/work/ProjectCover";
import { getNextProject, getProject, projects } from "@/lib/projects";
import { serviceById } from "@/lib/services";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.client} case study`,
    description: `${project.tagline} ${project.challenge.split(". ")[0]}.`,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.client}: ${project.title}`, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);

  const facts = [
    { label: "Client", value: project.client },
    { label: "Industry", value: `${project.industry}, ${project.location}` },
    { label: "Year", value: `${project.year} · ${project.duration}` },
    { label: "Services", value: project.services.map((id) => serviceById(id).title).join(", ") },
  ];

  return (
    <article>
      <header className="pb-12 pt-36 md:pt-44">
        <Container>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full text-haze transition hover:text-mist"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>
          <h1 className="mt-10 max-w-[18ch] text-display-2xl font-semibold">{project.title}</h1>
          <p className="mt-6 max-w-[48ch] text-xl text-haze">{project.tagline}</p>
          <dl className="mt-14 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-haze">{f.label}</dt>
                <dd className="mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-line">
          <ProjectCover project={project} className="aspect-[4/3] md:aspect-[16/9]" />
        </div>
      </Container>

      <Container className="mt-24 grid gap-16 md:mt-32 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <h2 className="text-display-md font-semibold">The challenge</h2>
        </Reveal>
        <Reveal className="md:col-span-7 md:col-start-6">
          <p className="text-xl leading-relaxed text-mist/90">{project.challenge}</p>
        </Reveal>

        <Reveal className="md:col-span-4">
          <h2 className="text-display-md font-semibold">Our approach</h2>
        </Reveal>
        <ol className="space-y-8 md:col-span-7 md:col-start-6">
          {project.approach.map((step, i) => (
            <Reveal as="li" key={i} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line pt-6">
              <span className="font-display text-2xl font-semibold text-spectrum">{i + 1}</span>
              <p className="text-lg leading-relaxed text-haze">{step}</p>
            </Reveal>
          ))}
        </ol>
      </Container>

      <section aria-labelledby="results-title" className="mt-24 md:mt-32">
        <Container>
          <Reveal className="glass rounded-[2rem] p-8 sm:p-12">
            <h2 id="results-title" className="text-display-md font-semibold">
              The outcome
            </h2>
            <p className="mt-4 max-w-[60ch] text-lg text-haze">{project.outcome}</p>
            <dl className="mt-12 grid gap-10 sm:grid-cols-3">
              {project.results.map((r) => (
                <div key={r.label} className="flex flex-col border-t border-line pt-6">
                  <dt className="order-2 mt-2 text-haze">{r.label}</dt>
                  <dd className="order-1 font-display text-display-lg font-semibold text-spectrum">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {project.testimonial && (
        <section aria-label="Client testimonial" className="mt-24 md:mt-32">
          <Container>
            <Reveal>
              <figure className="mx-auto max-w-4xl text-center">
                <blockquote className="font-display text-display-lg font-medium">
                  <p>“{project.testimonial.quote}”</p>
                </blockquote>
                <figcaption className="mt-8 text-haze">
                  <span className="text-mist">{project.testimonial.name}</span>, {project.testimonial.role}
                </figcaption>
              </figure>
            </Reveal>
          </Container>
        </section>
      )}

      <nav aria-label="Next project" className="mt-28 md:mt-40">
        <Container>
          <Link
            href={`/work/${next.slug}`}
            className="group grid items-center gap-8 border-y border-line py-10 md:grid-cols-12"
          >
            <span className="md:col-span-7">
              <span className="block text-haze">Next project</span>
              <span className="mt-2 block font-display text-display-xl font-semibold transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                {next.client}
              </span>
            </span>
            <span className="relative hidden overflow-hidden rounded-2xl border border-line md:col-span-4 md:col-start-9 md:block">
              <ProjectCover project={next} decorative className="aspect-[16/10] transition-transform duration-700 ease-out-expo group-hover:scale-105" />
              <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-mist text-ink">
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </Container>
      </nav>

      <CtaBand />
    </article>
  );
}
