import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pt-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgb(139_108_255_/_0.45)_1.5px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_50%_60%_at_70%_50%,black,transparent)]"
      />
      <Container>
        <p className="font-display text-[clamp(6rem,22vw,16rem)] font-semibold leading-none tracking-[-0.06em] text-spectrum">404</p>
        <h1 className="mt-4 text-display-lg font-semibold">This page is missing a few pixels.</h1>
        <p className="mt-4 max-w-[44ch] text-lg text-haze">
          The link may be out of date, or the page has moved. Head back home or browse our recent projects.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/work" variant="ghost" icon={<ArrowUpRight className="size-4" aria-hidden="true" />}>
            View our work
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
