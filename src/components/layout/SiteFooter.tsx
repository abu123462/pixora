import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { mainNav, site } from "@/lib/site";
import { services } from "@/lib/services";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line">
      <Container className="grid gap-12 pb-10 pt-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <LogoMark className="mb-6 size-8" />
          <p className="max-w-sm text-haze">
            An independent design and engineering studio. Twelve people in
            Lisbon, working with teams across Europe and North America.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block font-display text-2xl tracking-[-0.02em] text-mist underline decoration-line underline-offset-8 transition hover:decoration-violet sm:text-3xl"
          >
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          <div>
            <h2 className="mb-4 font-sans text-sm text-haze">Studio</h2>
            <ul className="space-y-2.5">
              {[{ href: "/", label: "Home" }, ...mainNav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-mist/85 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-sans text-sm text-haze">Services</h2>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="text-mist/85 transition hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="mb-4 font-sans text-sm text-haze">Visit</h2>
            <address className="not-italic text-mist/85">
              {site.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <a href={site.phoneHref} className="mt-2.5 block transition hover:text-white">
                {site.phone}
              </a>
            </address>
          </div>
        </nav>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-line py-6 text-sm text-haze sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Pixora Studio, Lda. All rights reserved.</p>
        <p>Designed and built in-house in Lisbon.</p>
      </Container>

      {/* Oversized wordmark that bleeds off the bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none px-4 text-center font-display text-[24vw] font-semibold leading-[0.72] tracking-[-0.07em] text-transparent [-webkit-text-stroke:1px_rgb(139_108_255_/_0.22)]"
      >
        pixora
      </div>
    </footer>
  );
}
