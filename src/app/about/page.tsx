import type { Metadata } from "next";
import { CountUp } from "@/components/about/CountUp";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

export const metadata: Metadata = {
  title: "About",
  description:
    "Pixora was founded in Lisbon in 2017 by a designer and an engineer. Today we are twelve people building digital products and brands for teams worldwide.",
  alternates: { canonical: "/about" },
};

const stats = [
  { to: 140, suffix: "+", label: "Projects launched since 2017" },
  { to: 12, label: "Designers, engineers and strategists" },
  { to: 87, suffix: "%", label: "Of revenue from returning clients" },
  { to: 23, label: "Design and development awards" },
];

const values = [
  {
    title: "Say what we see",
    body: "If the brief is solving the wrong problem, we'll tell you in week one, not after launch. Clear disagreement early saves months later.",
  },
  {
    title: "Small teams, senior people",
    body: "Nobody on a Pixora project is learning on your budget. The people in the pitch are the people doing the work.",
  },
  {
    title: "Craft is a business decision",
    body: "Load times, accessibility and the feel of a button all show up in conversion and retention. We polish the things that pay back.",
  },
  {
    title: "Leave teams stronger",
    body: "We document, pair and hand over properly. A good project ends with your team confident to carry on without us.",
  },
];

const timeline = [
  { year: "2017", text: "Inês and Tomás start Pixora from a shared desk in Cais do Sodré with one client, a local bakery chain." },
  { year: "2019", text: "First international client. The studio grows to six and moves into a former print shop in Santos." },
  { year: "2021", text: "We add a dedicated research practice and launch our first product built entirely in-house." },
  { year: "2024", text: "Tessera's new website wins a European design award, and we open a remote team in Amsterdam." },
  { year: "2026", text: "Twelve people, 140 launches, and the Halden app passes 38,000 accounts in its first year." },
];

const team = [
  { name: "Inês Carvalho", role: "Co-founder, Creative Director", initials: "IC" },
  { name: "Tomás Reis", role: "Co-founder, Technical Director", initials: "TR" },
  { name: "Amara Okafor", role: "Head of Research", initials: "AO" },
  { name: "Lukas Brandt", role: "Lead Product Designer", initials: "LB" },
  { name: "Sofia Mendes", role: "Brand Designer", initials: "SM" },
  { name: "Daniel Kowalski", role: "Senior Front-end Engineer", initials: "DK" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Pixora"
        title="A studio built by a designer and an engineer."
        lead="We started Pixora because we were tired of handing designs over a wall and hoping. Nine years later, design and code still happen at the same table."
      />

      <Container className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <h2 className="text-display-lg font-semibold">Our story</h2>
        </Reveal>
        <Reveal className="space-y-6 text-lg leading-relaxed text-haze md:col-span-6 md:col-start-7">
          <p>
            In 2017, Inês Carvalho was designing apps that rarely shipped the
            way she drew them. Tomás Reis was writing code from mock-ups that
            fell apart the moment real content arrived. They met on a project
            that went badly for both of them and decided to work differently.
          </p>
          <p>
            The idea was simple: one team that owns the whole journey from
            first workshop to production code. No hand-offs, no translation
            layers, no surprises at launch. That approach is still how every
            Pixora project runs.
          </p>
          <p>
            Today we are twelve people in Lisbon and Amsterdam. We take on
            around fifteen projects a year so that each one gets senior
            attention from start to finish.
          </p>
        </Reveal>
      </Container>

      <section aria-labelledby="stats-title" className="pt-24 md:pt-32">
        <Container>
          <h2 id="stats-title" className="sr-only">
            Pixora in numbers
          </h2>
          <dl className="grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col bg-ink p-8 sm:p-10"
              >
                <dt className="order-2 mt-3 text-haze">{s.label}</dt>
                <dd className="order-1 font-display text-display-xl font-semibold text-spectrum">
                  <CountUp to={s.to} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="pt-28 md:pt-40">
        <Container>
          <SectionIntro
            id="values-title"
            title="What we hold ourselves to."
            lead="Four principles we use to settle arguments, choose clients and decide what good enough means."
          />
          <ul className="grid gap-x-12 gap-y-12 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 0.08} className="border-t border-line pt-8">
                <h3 className="text-display-md font-medium">{v.title}</h3>
                <p className="mt-4 max-w-[48ch] leading-relaxed text-haze">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="timeline-title" className="pt-28 md:pt-40">
        <Container className="grid gap-12 md:grid-cols-12">
          <h2 id="timeline-title" className="text-display-lg font-semibold md:col-span-4">
            Nine years in five moments
          </h2>
          <ol className="relative md:col-span-7 md:col-start-6">
            <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-[linear-gradient(to_bottom,var(--color-violet),var(--color-electric),transparent)]" />
            {timeline.map((item, i) => (
              <Reveal as="li" key={item.year} delay={i * 0.05} className="relative pb-10 pl-10 last:pb-0">
                <span aria-hidden="true" className="absolute left-0 top-2 size-[11px] rounded-[3px] bg-ink ring-2 ring-violet" />
                <p className="font-display text-2xl font-semibold">{item.year}</p>
                <p className="mt-2 max-w-[52ch] leading-relaxed text-haze">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="team-title" className="pt-28 md:pt-40">
        <Container>
          <SectionIntro
            id="team-title"
            title="The people you'll work with."
            lead="A few of the twelve. Every project is led by one of our founders or directors."
          />
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
            {team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={(i % 3) * 0.06}>
                <div
                  aria-hidden="true"
                  className="relative grid aspect-square place-items-center overflow-hidden rounded-[1.5rem] border border-line bg-plum"
                  style={{
                    backgroundImage: `radial-gradient(circle at ${20 + ((i * 29) % 60)}% ${25 + ((i * 41) % 50)}%, rgb(139 108 255 / 0.45), transparent 55%), radial-gradient(circle at ${80 - ((i * 23) % 50)}% 90%, rgb(46 139 255 / 0.35), transparent 50%)`,
                  }}
                >
                  <span className="font-display text-[clamp(3rem,9vw,6.5rem)] font-semibold tracking-[-0.05em] text-white/90">
                    {m.initials}
                  </span>
                </div>
                <h3 className="mt-4 font-sans text-lg font-medium">{m.name}</h3>
                <p className="text-sm text-haze">{m.role}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title="Like how we work? We'd like to hear what you're building." />
    </>
  );
}
