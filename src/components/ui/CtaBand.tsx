import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "./Button";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";

type CtaBandProps = {
  title?: string;
  lead?: string;
};

export function CtaBand({
  title = "Have a project in mind? Let's talk it through.",
  lead = "Tell us what you're building and when you need it. We reply to every inquiry within one business day.",
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-title" className="mt-28 md:mt-40">
      <Container>
        <Reveal className="glass relative isolate overflow-hidden rounded-[2rem] px-6 py-14 sm:px-12 md:py-20 lg:px-16">
          <div
            aria-hidden="true"
            className="absolute -bottom-1/2 right-0 -z-10 h-[140%] w-3/4 bg-[radial-gradient(ellipse_at_center,rgb(139_108_255_/_0.35),rgb(46_139_255_/_0.15)_40%,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 -z-10 w-1/2 opacity-50 [background-image:radial-gradient(rgb(185_168_255_/_0.5)_1.2px,transparent_1.2px)] [background-size:18px_18px] [mask-image:linear-gradient(to_left,black,transparent)]"
          />
          <h2 id="cta-title" className="max-w-[18ch] text-display-xl font-semibold">
            {title}
          </h2>
          <p className="mt-6 max-w-[48ch] text-lg text-haze">{lead}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink
              href="/contact"
              icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
            >
              Start a project
            </ButtonLink>
            <a
              href={`mailto:${site.email}`}
              className="text-mist underline decoration-white/25 underline-offset-[6px] transition hover:decoration-mist"
            >
              or email {site.email}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
