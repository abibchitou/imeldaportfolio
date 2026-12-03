import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group relative block overflow-hidden border border-ivory/10 bg-charcoal"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-charcoal via-obsidian to-[#1B1214] p-8">
            <span className="font-serif text-4xl tracking-[0.14em] text-ivory/25 transition-transform duration-700 group-hover:scale-105 sm:text-5xl">
              {project.title}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-bordeaux-soft">
              {project.category}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-normal tracking-wide text-ivory sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-ash">{project.shortNature}</p>
          </div>

          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-ivory/25 text-ivory transition-all duration-300 group-hover:border-bordeaux group-hover:bg-bordeaux">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}