import { useId, type CSSProperties, type ReactNode } from "react";
import type { Project } from "@/lib/projects";

type CoverProps = { project: Project; className?: string; decorative?: boolean };

/**
 * Generated cover art for each case study. Every variant is a small composition
 * built from the project's palette and scaled with container query units, so it
 * stays crisp at any card size without shipping images.
 */
export function ProjectCover({ project, className = "", decorative = false }: CoverProps) {
  const { from, to, ink } = project.palette;
  const style = { "--from": from, "--to": to, "--ink": ink } as CSSProperties;
  const Variant = variants[project.cover];

  return (
    <div
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": `${project.client}: ${project.tagline}` })}
      style={style}
      className={`@container relative isolate overflow-hidden bg-[var(--ink)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_70%_at_75%_20%,color-mix(in_srgb,var(--from)_55%,transparent),transparent_65%),radial-gradient(ellipse_70%_60%_at_10%_100%,color-mix(in_srgb,var(--to)_45%,transparent),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(rgb(255_255_255_/_0.18)_1px,transparent_1px)] [background-size:3cqw_3cqw] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
      />
      <Variant />
    </div>
  );
}

function Glass({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <div
      className={`absolute rounded-[2.2cqw] border border-white/15 bg-white/[0.08] shadow-[0_2cqw_6cqw_-2cqw_rgb(0_0_0_/_0.55)] backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}

const spectrum = "bg-[linear-gradient(90deg,var(--from),var(--to))]";

function Fintech() {
  const pots = [
    { label: "Spendable", value: "€3,140", w: "72%" },
    { label: "Tax", value: "€1,240", w: "38%" },
    { label: "Buffer", value: "€440", w: "18%" },
  ];
  return (
    <>
      <div className="absolute left-[50%] top-[10%] h-[118%] w-[34%] rounded-[4cqw] border border-white/15 bg-[var(--ink)]/80 p-[2.4cqw] shadow-[0_4cqw_10cqw_-3cqw_rgb(0_0_0_/_0.7)]">
        <div className="mx-auto mb-[3cqw] h-[1cqw] w-[30%] rounded-full bg-white/15" />
        <p className="text-[1.6cqw] text-white/55">Available to spend</p>
        <p className="font-display text-[4.6cqw] font-semibold tracking-tight text-white">€3,140.00</p>
        <div className="mt-[3cqw] space-y-[2.2cqw]">
          {pots.map((p) => (
            <div key={p.label}>
              <div className="flex justify-between text-[1.45cqw] text-white/70">
                <span>{p.label}</span>
                <span>{p.value}</span>
              </div>
              <div className="mt-[0.8cqw] h-[1cqw] rounded-full bg-white/10">
                <div className={`h-full rounded-full ${spectrum}`} style={{ width: p.w }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <Glass className="left-[10%] top-[44%] w-[34%] p-[2.4cqw]">
        <p className="text-[1.5cqw] text-white/60">Invoice paid by Studio Nord</p>
        <p className="mt-[0.6cqw] font-display text-[3cqw] font-semibold text-white">+ €4,820</p>
        <p className="mt-[1.2cqw] text-[1.4cqw] text-white/60">€1,240 moved to Tax automatically</p>
      </Glass>
      <p className="absolute bottom-[8%] left-[10%] font-display text-[3.4cqw] font-semibold tracking-tight text-white/90">
        halden
      </p>
    </>
  );
}

function Fashion() {
  return (
    <>
      <div className={`absolute bottom-0 left-[54%] h-[86%] w-[30%] rounded-t-full opacity-90 ${spectrum}`} />
      <div className="absolute bottom-0 left-[60%] h-[70%] w-[18%] rounded-t-full border border-white/30" />
      <p className="absolute left-[8%] top-[12%] font-display text-[11cqw] font-light italic leading-none tracking-[-0.05em] text-white">
        Mirela
      </p>
      <p className="absolute left-[8.5%] top-[37%] max-w-[36%] text-[1.6cqw] leading-snug text-white/65">
        Cut, sewn and finished by hand in our Porto workshop.
      </p>
      <Glass className="bottom-[10%] left-[8%] flex w-[38%] items-center gap-[2cqw] p-[1.8cqw]">
        <div className={`aspect-[3/4] w-[24%] rounded-[1.2cqw] ${spectrum}`} />
        <div>
          <p className="text-[1.7cqw] font-medium text-white">Linen wrap dress</p>
          <p className="text-[1.4cqw] text-white/60">€290 · Made for you in 6 weeks</p>
          <div className="mt-[1cqw] flex gap-[0.8cqw]">
            {["XS", "S", "M", "L"].map((s) => (
              <span key={s} className="rounded-[0.6cqw] border border-white/25 px-[0.9cqw] text-[1.2cqw] text-white/80">
                {s}
              </span>
            ))}
          </div>
        </div>
      </Glass>
    </>
  );
}

function Health() {
  const id = useId();
  const line = `${id}-line`;
  const fill = `${id}-fill`;
  const points = "0,60 12,52 24,55 36,40 48,42 60,28 72,30 84,18 100,12";
  return (
    <>
      <Glass className="left-[8%] top-[14%] h-[72%] w-[46%] p-[2.6cqw]">
        <p className="text-[1.6cqw] text-white/60">Knee recovery · Week 4</p>
        <p className="font-display text-[3.4cqw] font-semibold text-white">Range of motion</p>
        <svg viewBox="0 0 100 70" className="mt-[2cqw] w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id={line} x1="0" x2="1">
              <stop offset="0" stopColor="var(--from)" />
              <stop offset="1" stopColor="var(--to)" />
            </linearGradient>
            <linearGradient id={fill} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--from)" stopOpacity=".35" />
              <stop offset="1" stopColor="var(--from)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`${points} 100,70 0,70`} fill={`url(#${fill})`} />
          <polyline points={points} fill="none" stroke={`url(#${line})`} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="mt-[1.4cqw] text-[1.5cqw] text-white/70">92° → 118° since surgery</p>
      </Glass>
      <div className="absolute right-[10%] top-[18%] w-[30%]">
        <svg viewBox="0 0 100 100" className="w-full -rotate-90">
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="7" />
          <circle cx="50" cy="50" r="42" fill="none" stroke={`url(#${line})`} strokeWidth="7" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="88" />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-display text-[5cqw] font-semibold leading-none text-white">8/12</p>
            <p className="text-[1.4cqw] text-white/60">reps counted</p>
          </div>
        </div>
      </div>
      <Glass className="bottom-[12%] right-[8%] w-[34%] p-[1.8cqw]">
        <p className="text-[1.4cqw] text-white/60">Pain after set</p>
        <div className="mt-[1cqw] flex gap-[0.7cqw]">
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className={`h-[2.2cqw] flex-1 rounded-[0.6cqw] ${n <= 2 ? spectrum : "bg-white/10"}`} />
          ))}
        </div>
      </Glass>
    </>
  );
}

function Coffee() {
  return (
    <>
      <div className="absolute left-1/2 top-[8%] h-[96%] w-[40%] -translate-x-1/2 rounded-t-[1.5cqw] bg-[#f1eefc] shadow-[0_4cqw_10cqw_-2cqw_rgb(0_0_0_/_0.7)]">
        <div className="h-[9%] rounded-t-[1.5cqw] border-b border-black/10 bg-[#e3def6]" />
        <div className="relative px-[3cqw] pt-[3cqw]">
          <p className="font-display text-[5cqw] font-bold leading-none tracking-[-0.04em] text-[var(--ink)]">fjord</p>
          <p className="mt-[0.8cqw] text-[1.4cqw] text-black/55">Small-batch roasters, Bergen</p>
          <svg viewBox="0 0 100 60" className="mt-[3cqw] w-full" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, i) => (
              <path
                key={i}
                d={`M0 ${48 - i * 4} C 18 ${40 - i * 5}, 30 ${50 - i * 6}, 50 ${30 - i * 2.5} S 82 ${38 - i * 4}, 100 ${22 - i * 2}`}
                fill="none"
                stroke={i % 3 === 0 ? "var(--from)" : "var(--to)"}
                strokeOpacity={0.35 + i * 0.07}
                strokeWidth="0.7"
              />
            ))}
          </svg>
          <div className="mt-[2cqw] flex items-end justify-between border-t border-black/10 pt-[1.6cqw] text-[var(--ink)]">
            <div>
              <p className="text-[2cqw] font-semibold">Huila, Colombia</p>
              <p className="text-[1.3cqw] text-black/55">Washed · 1,850 m · Plum, cacao</p>
            </div>
            <p className="text-[1.3cqw] text-black/55">250 g</p>
          </div>
        </div>
      </div>
      <div className={`absolute bottom-[12%] left-[10%] size-[11cqw] rounded-full opacity-80 blur-[0.2cqw] ${spectrum}`} />
    </>
  );
}

function Energy() {
  const bars = [22, 30, 41, 55, 68, 80, 88, 94, 90, 84, 72, 58, 44, 30, 20, 14];
  return (
    <>
      <Glass className="left-[8%] top-[12%] h-[76%] w-[60%] p-[2.6cqw]">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-[2.8cqw] font-semibold text-white">Today&apos;s generation</p>
          <p className="text-[1.4cqw] text-white/55">Kreuzberg Solar eG</p>
        </div>
        <div className="mt-[3cqw] flex h-[62%] items-end gap-[0.9cqw]">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-[0.6cqw] bg-[linear-gradient(to_top,var(--to),var(--from))]"
              style={{ height: `${h}%`, opacity: 0.45 + h / 180 }}
            />
          ))}
        </div>
        <div className="mt-[1cqw] flex justify-between text-[1.2cqw] text-white/45">
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
        </div>
      </Glass>
      <Glass className="right-[7%] top-[22%] w-[28%] p-[2.2cqw]">
        <p className="text-[1.4cqw] text-white/60">Your share this month</p>
        <p className="font-display text-[4.4cqw] font-semibold leading-tight text-white">312 kWh</p>
        <p className="text-[1.4cqw] text-white/60">€58 saved · 141 kg CO₂ avoided</p>
      </Glass>
      <Glass className="bottom-[16%] right-[12%] flex w-[22%] items-center gap-[1.2cqw] p-[1.6cqw]">
        <span className={`size-[2.4cqw] rounded-full ${spectrum}`} />
        <p className="text-[1.4cqw] text-white/80">Forecast: sunny, 41 kWh</p>
      </Glass>
    </>
  );
}

function Architecture() {
  // 0 = square, 1–4 = quarter circles anchored at each corner, 5 = empty
  const tiles = [1, 0, 5, 2, 0, 3, 5, 0, 4, 1, 0, 2, 0, 5, 3, 0, 4, 0, 2, 5, 0, 1, 0, 3];
  const radius = ["", "rounded-tl-full", "rounded-tr-full", "rounded-br-full", "rounded-bl-full"];
  return (
    <>
      <div className="absolute right-[6%] top-1/2 grid w-[50%] -translate-y-1/2 grid-cols-6 gap-[0.8cqw]">
        {tiles.map((t, i) => (
          <div
            key={i}
            className={`aspect-square ${t === 5 ? "border border-white/15" : ""} ${radius[t] ?? ""}`}
            style={
              t === 5
                ? undefined
                : {
                    background: `linear-gradient(${(i * 37) % 360}deg, var(--from), var(--to))`,
                    opacity: 0.55 + ((i * 13) % 45) / 100,
                  }
            }
          />
        ))}
      </div>
      <div className="absolute bottom-[12%] left-[8%] max-w-[36%]">
        <p className="font-display text-[7cqw] font-semibold leading-none tracking-[-0.05em] text-white">tessera</p>
        <p className="mt-[1.6cqw] text-[1.6cqw] leading-snug text-white/60">
          Architecture and urban design. Lisbon, since 2009.
        </p>
      </div>
      <div className="absolute left-[8%] top-[12%] flex gap-[2cqw] text-[1.4cqw] text-white/55">
        <span>Projects</span>
        <span>Practice</span>
        <span>Journal</span>
      </div>
    </>
  );
}

const variants: Record<Project["cover"], () => ReactNode> = {
  fintech: Fintech,
  fashion: Fashion,
  health: Health,
  coffee: Coffee,
  energy: Energy,
  architecture: Architecture,
};
