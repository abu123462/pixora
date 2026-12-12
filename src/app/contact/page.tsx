import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Pixora. Tell us what you're building and we'll reply within one business day.",
  alternates: { canonical: "/contact" },
};

const details = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: MapPin, label: "Studio", value: site.address.join(", ") },
  { icon: Clock, label: "Hours", value: "Monday to Friday, 9:30–18:30 WET" },
];

export default function ContactPage() {
  return (
    <section className="relative isolate overflow-hidden pt-36 md:pt-44">
      <div
        aria-hidden="true"
        className="absolute -left-40 top-20 -z-10 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(139_108_255_/_0.22),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 bottom-0 -z-10 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(46_139_255_/_0.18),transparent_65%)] blur-2xl"
      />
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-6 flex items-center gap-2.5 text-haze">
            <span className="size-2 rounded-[2px] bg-violet" aria-hidden="true" />
            Contact
          </p>
          <h1 className="text-display-xl font-semibold">Tell us what you&apos;re building.</h1>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-haze">
            Share a few details and a director will reply within one business
            day. If it&apos;s a fit, we&apos;ll set up a 30-minute call to dig
            into goals, timing and budget.
          </p>

          <ul className="mt-12 space-y-6 border-t border-line pt-8">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line">
                  <Icon className="size-4 text-violet-soft" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-haze">{label}</span>
                  {href ? (
                    <a href={href} className="underline decoration-white/20 underline-offset-4 transition hover:decoration-mist">
                      {value}
                    </a>
                  ) : (
                    <span>{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
