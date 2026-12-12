import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { Reveal } from "@/components/ui/Reveal";

/** Large typographic list of services; each row expands its summary on hover/focus. */
export function ServiceRows() {
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => (
        <Reveal as="li" key={s.id} delay={i * 0.06} className="border-b border-line">
          <Link
            href={`/services#${s.id}`}
            className="group relative isolate grid gap-4 py-8 md:grid-cols-12 md:items-center md:py-10"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-[linear-gradient(90deg,rgb(139_108_255_/_0.12),rgb(46_139_255_/_0.04)_60%,transparent)] transition-transform duration-700 ease-out-expo group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
            <h3 className="text-display-lg font-medium transition-transform duration-500 ease-out-expo group-hover:translate-x-3 md:col-span-6">
              {s.title}
            </h3>
            <p className="max-w-[40ch] text-haze md:col-span-4 md:col-start-8">{s.summary}</p>
            <span className="hidden justify-self-end md:col-span-1 md:col-start-12 md:block" aria-hidden="true">
              <ArrowUpRight className="size-7 text-haze transition duration-500 ease-out-expo group-hover:rotate-45 group-hover:text-mist" />
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
