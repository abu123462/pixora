import type { ReactNode } from "react";
import { Container } from "./Container";

type PageHeroProps = {
  title: ReactNode;
  lead: ReactNode;
  /** Short context line rendered above the title, e.g. a page name. */
  kicker: string;
  children?: ReactNode;
};

export function PageHero({ title, lead, kicker, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-40 md:pb-24 md:pt-48">
      {/* Faint pixel grid echoing the home hero, without the animation */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-70 [background-image:linear-gradient(rgb(139_108_255_/_0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(46_139_255_/_0.08)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_60%_80%_at_80%_0%,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(139_108_255_/_0.28),rgb(46_139_255_/_0.12)_45%,transparent_70%)] blur-2xl"
      />
      <Container>
        <p className="mb-6 flex items-center gap-2.5 text-haze">
          <span className="size-2 rounded-[2px] bg-violet" aria-hidden="true" />
          {kicker}
        </p>
        <h1 className="max-w-[16ch] text-display-2xl font-semibold">{title}</h1>
        <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-haze sm:text-xl">{lead}</p>
        {children}
      </Container>
    </section>
  );
}
