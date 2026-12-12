"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PixelField } from "./PixelField";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const ease = [0.16, 1, 0.3, 1] as const;
const lines = ["Brands and products,", "resolved to the", "last pixel."];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28"
    >
      <div className="absolute inset-0 -z-10">
        <PixelField />
        {/* Fade the grid into the page below and behind the text column */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,var(--color-ink))]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_18%_55%,rgb(7_6_13_/_0.8),transparent_75%)]" />
      </div>

      <Container className="flex flex-1 flex-col justify-center py-16">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 flex items-center gap-3 text-haze"
        >
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-[2px] bg-electric/60" />
            <span className="relative inline-flex size-2 rounded-[2px] bg-electric" />
          </span>
          Design and engineering studio in Lisbon. Booking projects for March 2027.
        </motion.p>

        <h1
          id="hero-title"
          className="max-w-[12ch] text-display-2xl font-semibold sm:max-w-none"
        >
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.09, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease }}
          className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <p className="max-w-[46ch] text-lg leading-relaxed text-haze sm:text-xl">
            Pixora is a twelve-person team of designers and engineers. We
            build websites, apps and identities for companies that care about
            the details their customers notice.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" icon={<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />}>
              Start a project
            </ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              See our work
            </ButtonLink>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
