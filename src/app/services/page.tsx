import type { Metadata } from "next";
import Link from "next/link";
import { Check, Code2, Palette, PenTool } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Faq } from "@/components/services/Faq";
import { engagements, faqs, processSteps, services, type ServiceId } from "@/lib/services";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, UI/UX design and branding from one senior team. See what each service includes, how we work and what projects typically cost.",
  alternates: { canonical: "/services" },
};

const icons: Record<ServiceId, LucideIcon> = {
  "web-development": Code2,
  "ui-ux-design": PenTool,
  branding: Palette,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="We help you decide, design and ship."
        lead="Three services that work on their own or together. Most clients start with one and stay for the others, because the same team carries the thinking across."
      >
        <nav aria-label="Services on this page" className="mt-10 flex flex-wrap gap-2">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-line px-4 py-2 text-sm text-haze transition hover:border-white/25 hover:text-mist"
            >
              {s.title}
            </Link>
          ))}
        </nav>
      </PageHero>

      <Container className="space-y-6">
        {services.map((s) => {
          const Icon = icons[s.id];
          const examples = projects.filter((p) => p.services.includes(s.id)).slice(0, 2);
          return (
            <Reveal key={s.id}>
              <section
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="glass scroll-mt-28 rounded-[2rem] p-6 sm:p-10 lg:p-14"
              >
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <span className="grid size-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,rgb(139_108_255_/_0.35),rgb(46_139_255_/_0.25))] ring-1 ring-white/10">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h2 id={`${s.id}-title`} className="mt-8 text-display-xl font-semibold">
                      {s.title}
                    </h2>
                    <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-haze">{s.description}</p>
                    <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-6">
                      <div>
                        <dt className="text-sm text-haze">Typical timeline</dt>
                        <dd className="mt-1 font-display text-xl">{s.timeline}</dd>
                      </div>
                      <div>
                        <dt className="text-sm text-haze">Projects from</dt>
                        <dd className="mt-1 font-display text-xl">{s.startingAt}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="lg:col-span-5 lg:col-start-8">
                    <h3 className="font-sans text-sm text-haze">What&apos;s included</h3>
                    <ul className="mt-4 divide-y divide-line border-y border-line">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-3 py-3.5">
                          <Check className="size-4 shrink-0 text-electric-soft" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <h3 className="mt-8 font-sans text-sm text-haze">Tools we use</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.tools.map((t) => (
                        <li key={t} className="rounded-full bg-white/[0.05] px-3 py-1.5 text-sm">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-8 text-sm text-haze">
                      See it in practice:{" "}
                      {examples.map((p, i) => (
                        <span key={p.slug}>
                          <Link href={`/work/${p.slug}`} className="text-mist underline decoration-white/25 underline-offset-4 hover:decoration-mist">
                            {p.client}
                          </Link>
                          {i < examples.length - 1 ? " and " : "."}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </section>
            </Reveal>
          );
        })}
      </Container>

      <section aria-labelledby="process-title" className="pt-28 md:pt-40">
        <Container>
          <SectionIntro
            id="process-title"
            title="How a project runs, week by week."
            lead="Four stages with a clear output at the end of each. You see working material every week, never a big reveal at the end."
          />
          <ol className="grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08} className="flex flex-col bg-ink p-8">
                <span className="font-display text-5xl font-semibold text-spectrum">{i + 1}</span>
                <h3 className="mt-10 text-2xl font-medium">{step.title}</h3>
                <p className="mt-1 text-sm text-electric-soft">{step.duration}</p>
                <p className="mt-4 leading-relaxed text-haze">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="engagements-title" className="pt-28 md:pt-40">
        <Container>
          <SectionIntro
            id="engagements-title"
            title="Ways to work with us."
            lead="Prices are starting points for planning. We send a fixed quote after a first call."
          />
          <ul className="grid gap-6 md:grid-cols-3">
            {engagements.map((e, i) => (
              <Reveal as="li" key={e.name} delay={i * 0.06} className="rounded-[1.5rem] border border-line p-8">
                <h3 className="text-2xl font-medium">{e.name}</h3>
                <p className="mt-2 font-display text-3xl font-semibold text-spectrum">{e.price}</p>
                <p className="mt-6 leading-relaxed text-haze">{e.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="faq-title" className="pt-28 md:pt-40">
        <Container className="grid gap-10 md:grid-cols-12">
          <h2 id="faq-title" className="text-display-lg font-semibold md:col-span-4">
            Questions we hear often
          </h2>
          <div className="md:col-span-7 md:col-start-6">
            <Faq items={faqs} />
          </div>
        </Container>
      </section>

      <CtaBand title="Not sure which service you need? Start with a call." />
    </>
  );
}
