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
      <div
        role="group"
        aria-label="Filtrer les œuvres par catégorie"
        className="flex flex-wrap gap-x-8 gap-y-3 border-b border-ivory/10 pb-5"
      >
        {availableCategories.map((category) => {
          const isActive = active === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(category)}
              className={cn(
                "relative py-1 text-xs uppercase tracking-[0.2em] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ivory",
                isActive ? "text-ivory" : "text-ash hover:text-ivory"
              )}
            >
              {category}
              <span
                className={cn(
                  "absolute -bottom-[21px] left-0 h-[1px] bg-bordeaux transition-all duration-300",
                  isActive ? "w-full" : "w-0"
                )}
              />
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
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
