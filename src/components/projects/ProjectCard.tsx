import Link from "next/link";
import type { Project } from "@/data/projects";
import { Plate } from "@/components/ui/Plate";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  /** Numéro d'ordre affiché en Courier (01, 02…) */
  index?: number;
  /** Classe de ratio photographique, ex. "aspect-[3/4]" */
  ratio?: string;
  sizes?: string;
  /** Taille du titre superposé */
  titleSize?: "lg" | "md";
  /** Informations détaillées visibles seulement au survol (écran à souris) */
  revealOnHover?: boolean;
  className?: string;
}

export function ProjectCard({
  project,
  index,
  ratio = "aspect-[4/5]",
  sizes = "(max-width: 768px) 100vw, 60vw",
  titleSize = "md",
  revealOnHover = false,
  className,
}: ProjectCardProps) {
  const number = index !== undefined ? String(index + 1).padStart(2, "0") : null;
  const contribution =
    project.contributionStatus === "confirmed" ? project.imeldaContribution : null;

  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className={cn("group block", className)}
      aria-label={`${project.title} — ${project.format}`}
    >
      <Plate
        src={project.coverImage}
        alt={project.coverImage ? `Visuel de ${project.title}` : `Emplacement du visuel de ${project.title}`}
        ratio={ratio}
        sizes={sizes}
        hint="Visuel officiel à intégrer (public/images/projects/)"
      >
        <div className="scrim-bottom" aria-hidden="true" />
        <h3
          className={cn(
            "title-soft absolute inset-x-0 bottom-0 p-4 font-serif font-light italic leading-[0.95] tracking-[-0.01em] text-ivory sm:p-6",
            titleSize === "lg"
              ? "text-[clamp(2.5rem,6.2vw,6rem)]"
              : "text-[clamp(1.9rem,3.6vw,3.4rem)]"
          )}
        >
          {project.title}
        </h3>
      </Plate>

      <div className="mt-3 flex items-baseline justify-between gap-4">
        <p className="meta">
          {number && <span className="meta-strong">{number} — </span>}
          {project.category}
        </p>
        <p className="meta text-right">{project.format}</p>
      </div>

      {contribution && (
        <p
          className={cn(
            "mt-2 max-w-md text-sm leading-relaxed text-ivory/75",
            revealOnHover && "reveal-on-hover"
          )}
        >
          {contribution}
        </p>
      )}
    </Link>
  );
}
