import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionIntroProps = {
  id?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function SectionIntro({ id, title, lead, action, className = "" }: SectionIntroProps) {
  return (
    <Reveal className={`mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end ${className}`}>
      <h2 id={id} className="text-display-xl font-semibold md:col-span-7">
        {title}
      </h2>
      {(lead || action) && (
        <div className="flex flex-col items-start gap-6 md:col-span-4 md:col-start-9">
          {lead && <p className="text-lg leading-relaxed text-haze">{lead}</p>}
          {action}
        </div>
      )}
    </Reveal>
  );
}
