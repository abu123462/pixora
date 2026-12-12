import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCover } from "./ProjectCover";
import type { Project } from "@/lib/projects";
import { serviceById } from "@/lib/services";

type ProjectCardProps = {
  project: Project;
  /** Taller cover for featured placements. */
  size?: "default" | "large";
  headingLevel?: "h2" | "h3";
};

export function ProjectCard({ project, size = "default", headingLevel: Heading = "h3" }: ProjectCardProps) {
  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-[1.5rem] border border-line">
        <ProjectCover
          project={project}
          className={`transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.03] ${
            size === "large" ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]"
          }`}
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="text-sm text-haze">
            {project.client}, {project.year}
          </p>
          <Heading className="mt-1.5 text-display-md font-medium">
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:rounded-[1.5rem]">
              {project.title}
            </Link>
          </Heading>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Services">
            {project.services.map((id) => (
              <li key={id} className="rounded-full border border-line px-3 py-1 text-xs text-haze">
                {serviceById(id).title}
              </li>
            ))}
          </ul>
        </div>
        <span
          aria-hidden="true"
          className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-transparent group-hover:bg-mist group-hover:text-ink"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </article>
  );
}
