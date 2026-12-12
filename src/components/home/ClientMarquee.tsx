const clients = [
  "Halden",
  "Mirela Atelier",
  "Kinetica",
  "Fjord Coffee",
  "Lumen Grid",
  "Tessera",
  "Northlake Capital",
  "Oro Labs",
  "Ferrovia",
  "Quanta Bio",
];

export function ClientMarquee() {
  return (
    <section aria-label="Selected clients" className="relative border-y border-line py-7">
      <ul className="sr-only">
        {clients.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
      >
        <div className="flex shrink-0 animate-[marquee_45s_linear_infinite] items-center motion-reduce:animate-none">
          {[...clients, ...clients].map((c, i) => (
            <span key={i} className="flex items-center whitespace-nowrap px-8 font-display text-2xl font-medium tracking-[-0.03em] text-mist/45 sm:text-3xl">
              {c}
              <span className="ml-16 size-1.5 rounded-[1px] bg-violet/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
