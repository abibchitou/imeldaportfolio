"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioCategories, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

type Filter = "Tout" | ProjectCategory;

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("Tout");

  // On ne propose que les catégories qui contiennent au moins un projet
  const availableCategories = portfolioCategories.filter(
    (category) =>
      category === "Tout" || projects.some((project) => project.category === category)
  );

  const visibleProjects =
    active === "Tout" ? projects : projects.filter((project) => project.category === active);

  return (
    <div>
      <div role="group" aria-label="Filtrer les œuvres par catégorie" className="flex flex-wrap gap-2">
        {availableCategories.map((category) => {
          const isActive = active === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(category)}
              className={cn(
                "min-h-11 rounded-full border px-5 py-2 text-sm transition-colors",
                isActive
                  ? "border-ivory bg-ivory text-obsidian"
                  : "border-ivory/20 text-ivory/75 hover:border-ivory/60 hover:text-ivory"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-10 grid gap-3 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="min-h-[22rem]"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visibleProjects.length === 0 && (
        <p className="mt-12 text-sm text-ash">Aucune œuvre dans cette catégorie pour le moment.</p>
      )}
    </div>
  );
}
