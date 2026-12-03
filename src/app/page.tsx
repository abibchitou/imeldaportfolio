import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { getFeaturedProjects, projects } from "@/data/projects";
import type { ProjectCategory } from "@/data/projects";
import { Hero } from "@/components/hero/Hero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Plate } from "@/components/ui/Plate";
import { Reveal, RevealFrame } from "@/components/animations/Reveal";

// Composition asymétrique des œuvres mises en avant (reprise en boucle si > 4)
const featuredLayout = [
  {
    wrap: "md:col-span-8",
    ratio: "aspect-[4/3] md:aspect-[16/10]",
    size: "lg" as const,
    sizes: "(max-width: 768px) 100vw, 62vw",
  },
  {
    wrap: "col-span-10 col-start-3 md:col-span-3 md:col-start-10 md:mt-40",
    ratio: "aspect-[3/4]",
    size: "md" as const,
    sizes: "(max-width: 768px) 80vw, 26vw",
  },
  {
    wrap: "col-span-10 md:col-span-4 md:col-start-2 md:mt-10",
    ratio: "aspect-square",
    size: "md" as const,
    sizes: "(max-width: 768px) 80vw, 34vw",
  },
  {
    wrap: "md:col-span-6 md:col-start-7 md:mt-20",
    ratio: "aspect-[4/3]",
    size: "md" as const,
    sizes: "(max-width: 768px) 100vw, 50vw",
  },
];

const formats: Array<{ category: ProjectCategory; text: string }> = [
  { category: "Cinéma", text: "Longs-métrages et courts-métrages de fiction." },
  { category: "Séries", text: "Séries audiovisuelles et web-séries." },
  { category: "Animation", text: "Développement de projets de séries d’animation." },
  { category: "Podcast", text: "Productions sonores et podcasts." },
  { category: "Photographie narrative", text: "Textes accompagnant des projets photographiques." },
];

function formatHref(category: ProjectCategory): string | null {
  const matches = projects.filter((p) => p.category === category);
  if (matches.length === 0) return null;
  if (matches.length === 1) return `/portfolio/${matches[0].slug}`;
  return `/portfolio?categorie=${encodeURIComponent(category)}`;
}

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <div>
      <Hero />

      {/* Œuvres choisies */}
      <section className="page-frame pt-28 lg:pt-40" aria-labelledby="oeuvres-titre">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="meta">Séquence 01 — Œuvres</p>
              <h2 id="oeuvres-titre" className="section-title mt-4">
                Œuvres <em>choisies</em>
              </h2>
            </div>
            <Link href="/portfolio" className="link-text">
              Toutes les œuvres <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="grid-asym mt-14 gap-y-14 md:mt-20 md:gap-y-0">
          {featured.map((project, idx) => {
            const layout = featuredLayout[idx % featuredLayout.length];
            return (
              <div key={project.slug} className={`col-span-12 ${layout.wrap}`}>
                <Reveal>
                  <ProjectCard
                    project={project}
                    index={projects.findIndex((p) => p.slug === project.slug)}
                    ratio={layout.ratio}
                    sizes={layout.sizes}
                    titleSize={layout.size}
                  />
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Parcours : extrait de revue sur fond ivoire */}
      <section className="on-paper mt-32 lg:mt-48" aria-labelledby="parcours-titre">
        <div className="page-frame py-20 lg:py-32">
          <div className="grid-asym gap-y-12">
            <div className="col-span-12 lg:col-span-7 lg:col-start-6">
              <p className="meta">Séquence 02 — Portrait</p>
              <h2 id="parcours-titre" className="section-title mt-4">
                Par<em>cours</em>
              </h2>
            </div>

            <div className="col-span-12 sm:col-span-8 lg:col-span-4 lg:row-start-1 lg:row-span-2 lg:mt-6">
              <RevealFrame>
                <Plate
                  src={siteConfig.media.secondaryPortrait}
                  alt="Imelda BATAMOUSSI"
                  ratio="aspect-[3/4]"
                  sizes="(max-width: 1024px) 80vw, 32vw"
                  label="IB"
                  hint="Portrait secondaire à intégrer : siteConfig.media.secondaryPortrait"
                />
              </RevealFrame>
              <p className="meta mt-3">Imelda Batamoussi — {siteConfig.location}</p>
            </div>

            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="drop-cap font-serif text-[1.65rem] font-light leading-[1.25] sm:text-4xl">
                  Formée en réalisation télévision et cinéma à l’Institut Supérieur des Métiers de
                  l’Audiovisuel (ISMA), où j’ai bénéficié d’une bourse d’études de Netflix, j’ai
                  choisi de faire de l’écriture scénaristique mon principal domaine d’expression
                  professionnelle.
                </p>
                <div className="rule mt-10" />
                <div className="mt-6">
                  <Link href="/about" className="link-text">
                    Lire le portrait complet <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Formats narratifs */}
      <section className="page-frame pt-28 lg:pt-40" aria-labelledby="formats-titre">
        <div className="grid-asym gap-y-6">
          <div className="col-span-12 lg:col-span-5">
            <p className="meta">Séquence 03 — Formats</p>
            <h2 id="formats-titre" className="section-title mt-4">
              Formats
            </h2>
          </div>
          <p className="col-span-12 max-w-sm self-end font-serif text-2xl font-light italic leading-snug text-ivory/85 lg:col-span-4 lg:col-start-9">
            Un même regard d’autrice, de l’écran à la voix et à l’image.
          </p>
        </div>

        <ul className="mt-14 border-t border-ivory/30">
          {formats.map((format, idx) => {
            const href = formatHref(format.category);
            const count = projects.filter((p) => p.category === format.category).length;
            const row = (
              <>
                <span className="meta pt-3 sm:pt-5 md:col-span-1">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-[clamp(2.25rem,6.5vw,5.5rem)] font-light leading-[1] tracking-[-0.015em] md:col-span-6">
                  {idx % 2 === 1 ? <em className="font-normal">{format.category}</em> : format.category}
                </span>
                <span className="max-w-xs self-center text-sm leading-relaxed text-ash md:col-span-3 group-hover:text-inherit">
                  {format.text}
                </span>
                <span className="meta self-center md:col-span-2 md:text-right">
                  {count > 0 ? (
                    <>
                      {count} {count > 1 ? "œuvres" : "œuvre"} <span aria-hidden="true">→</span>
                    </>
                  ) : (
                    "Pas encore en ligne"
                  )}
                </span>
              </>
            );
            const rowClass =
              "format-row group grid gap-x-6 gap-y-2 border-b border-ivory/30 py-5 md:grid-cols-12 md:py-7";
            return (
              <li key={format.category}>
                {href ? (
                  <Link href={href} className={rowClass}>
                    {row}
                  </Link>
                ) : (
                  <div className={rowClass}>{row}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Contact : conclusion éditoriale */}
      <section className="page-frame pt-32 lg:pt-48" aria-labelledby="contact-final">
        <div className="rule-strong" />
        <div className="grid-asym gap-y-10 pt-10">
          <p className="meta col-span-12 lg:col-span-2">Fin de séquence</p>
          <div className="col-span-12 lg:col-span-10">
            <Reveal>
              <h2
                id="contact-final"
                className="font-serif text-[clamp(2.75rem,8.5vw,8.5rem)] font-light leading-[0.95] tracking-[-0.025em]"
              >
                Et si nous racontions une <em className="font-normal text-bordeaux-soft">nouvelle histoire&nbsp;?</em>
              </h2>
              <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4">
                <Link href="/contact" className="link-text text-base">
                  Écrire à Imelda <span aria-hidden="true">→</span>
                </Link>
                <span className="rule-accent" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
