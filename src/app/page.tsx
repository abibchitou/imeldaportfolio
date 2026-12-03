import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { getFeaturedProjects } from "@/data/projects";
import { Hero } from "@/components/hero/Hero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

const container = "mx-auto max-w-[88rem] px-3 sm:px-6";

// Largeurs en alternance pour une grille asymétrique
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

const formats = [
  {
    title: "Cinéma",
    text: "Longs-métrages et courts-métrages de fiction.",
  },
  {
    title: "Séries",
    text: "Séries audiovisuelles et web-séries.",
  },
  {
    title: "Animation",
    text: "Développement de projets de séries d’animation.",
  },
  {
    title: "Podcast",
    text: "Productions sonores et podcasts.",
  },
  {
    title: "Photographie narrative",
    text: "Textes accompagnant des projets photographiques.",
  },
];

const pillLink =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-sm text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-obsidian";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <div>
      <Hero />

      {/* Œuvres choisies */}
      <section className={cn(container, "py-20 lg:py-28")}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight sm:text-6xl">
            Œuvres
            <br />
            choisies
          </h2>
          <Link href="/portfolio" className={pillLink}>
            Tout le portfolio <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-12">
          {featured.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              className={cn("min-h-[22rem] md:min-h-[26rem]", spans[idx % spans.length])}
            />
          ))}
        </div>
      </section>

      {/* Parcours */}
      <section className={cn(container, "pb-20 lg:pb-28")}>
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 px-2 py-4 lg:col-span-4">
            <span className="font-display text-sm text-ash" aria-hidden="true">
              (*)
            </span>
            <h2 className="font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight sm:text-6xl">
              Par
              <br />
              cours
            </h2>
          </div>

          <div className="glow-card flex flex-col justify-between gap-10 rounded-3xl p-7 sm:p-9 lg:col-span-8">
            <div className="flex flex-wrap gap-2">
              <span className="tag">ISMA</span>
              <span className="tag">Réalisation télévision et cinéma</span>
            </div>
            <p className="max-w-3xl font-serif text-2xl leading-snug text-ivory sm:text-3xl">
              Formée à l’Institut Supérieur des Métiers de l’Audiovisuel, Imelda BATAMOUSSI a fait de
              l’écriture scénaristique son principal domaine d’expression professionnelle.
            </p>
            <div>
              <Link href="/about" className={pillLink}>
                Lire le portrait complet <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex min-h-[13rem] flex-col justify-between gap-8 rounded-3xl bg-charcoal p-7 lg:col-span-4 lg:col-start-5">
            <h3 className="font-display text-xl font-bold uppercase tracking-tight">Formation</h3>
            <p className="text-sm leading-relaxed text-ivory/70">
              Réalisation télévision et cinéma à l’Institut Supérieur des Métiers de l’Audiovisuel
              (ISMA).
            </p>
          </div>

          <div className="flex min-h-[13rem] flex-col justify-between gap-8 rounded-3xl bg-bordeaux/30 p-7 lg:col-span-4">
            <h3 className="font-display text-xl font-bold uppercase tracking-tight">Bourse Netflix</h3>
            <p className="text-sm leading-relaxed text-ivory/80">
              À l’ISMA, elle a bénéficié d’une bourse d’études de Netflix.
            </p>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className={cn(container, "pb-20 lg:pb-28")}>
        <h2 className="text-center font-display text-4xl font-bold uppercase tracking-tight sm:text-6xl">
          Formats
        </h2>
        <p className="mx-auto mt-4 max-w-md text-center text-sm text-ash">
          Un même regard d’autrice, de l’écran à la voix et à l’image.
        </p>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {formats.map((format, idx) => (
            <Link
              key={format.title}
              href="/portfolio"
              className={cn(
                "group flex min-h-[22rem] flex-col justify-between rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1",
                idx === 1 ? "bg-bordeaux/30" : "glow-card"
              )}
            >
              <span className="tag self-start">{String(idx + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-2xl font-bold uppercase leading-[1.05] tracking-tight">
                  {format.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">{format.text}</p>
                <span className="mt-6 flex items-center justify-between border-t border-ivory/15 pt-4 text-sm text-bordeaux-soft">
                  Voir les œuvres
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className={cn(container, "pb-24")}>
        <div className="glow-card flex flex-col items-center rounded-[2rem] px-6 py-20 text-center sm:py-28">
          <h2 className="max-w-3xl font-display text-3xl font-bold uppercase leading-[1.08] tracking-tight sm:text-5xl">
            {siteConfig.contactCta}
          </h2>
          <Link
            href="/contact"
            className="mt-10 inline-flex min-h-12 items-center gap-3 rounded-full bg-ivory px-7 py-3 text-sm font-medium text-obsidian transition-colors hover:bg-bordeaux-soft"
          >
            Prendre contact <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
