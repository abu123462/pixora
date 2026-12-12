"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/lib/projects";
import { services, type ServiceId } from "@/lib/services";

type Filter = "all" | ServiceId;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All projects" },
  ...services.map((s) => ({ id: s.id, label: s.title })),
];

export function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.services.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter projects by service" className="mb-12 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f.id === "all" ? projects.length : projects.filter((p) => p.services.includes(f.id as ServiceId)).length;
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm transition-colors ${
                active ? "text-ink" : "border border-line text-haze hover:border-white/25 hover:text-mist"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="work-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-mist"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              {f.label}
              <span className={`ml-2 ${active ? "text-ink/60" : "text-haze/70"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <motion.ul layout className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} headingLevel="h2" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
