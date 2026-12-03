import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className={cn(
        "group relative block h-full min-h-[20rem] overflow-hidden rounded-3xl bg-charcoal",
        className
      )}
    >
      {project.coverImage ? (
        <Image
          src={project.coverImage}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="glow-card absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="tag">{project.category}</span>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ivory/25 text-ivory transition-colors duration-300 group-hover:border-ivory group-hover:bg-ivory group-hover:text-obsidian">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div>
          <h3 className="font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight text-ivory sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-ivory/70">{project.shortNature}</p>
        </div>
      </div>
    </Link>
  );
}
