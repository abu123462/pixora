import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { WorkGrid } from "@/components/work/WorkGrid";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from Pixora: fintech, fashion e-commerce, healthcare, climate tech, packaging and architecture projects across Europe.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        kicker="Selected work"
        title="Work that moved a number."
        lead="Six recent projects, each with the problem we were asked to solve and what changed after launch. Filter by discipline to see how we approach each one."
      />
      <Container>
        <WorkGrid />
      </Container>
      <CtaBand title="Want results like these? Tell us about your project." />
    </>
  );
}
