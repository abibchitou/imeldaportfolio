import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { getFeaturedProjects } from "@/data/projects";
import { Reveal } from "@/components/animations/Reveal";
import { Hero } from "@/components/hero/Hero";
import { ProjectCard } from "@/components/projects/ProjectCard";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <div>
      {/* B. Hero Section */}
      <Hero />

      {/* C. Sélection de projets */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-ivory/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-bordeaux-soft">
                Sélection d’œuvres
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light text-ivory sm:text-5xl">
                Projets choisis
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ash transition-colors hover:text-ivory"
            >
              Voir tout le portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {featured.map((project, idx) => (
            <Reveal key={project.slug} delay={0.08 * idx}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* D. Présentation courte */}
      <section className="border-y border-ivory/10 bg-charcoal">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.24em] text-bordeaux-soft">
                Parcours & voix d’autrice
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light text-ivory">
                De la réalisation à l’écriture scénaristique
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.12}>
              <p className="font-serif text-2xl leading-relaxed text-ivory/90 sm:text-3xl">
                Formée en réalisation télévision et cinéma à l’Institut Supérieur des
                Métiers de l’Audiovisuel (ISMA), où elle a bénéficié d’une bourse
                d’études de Netflix, Imelda BATAMOUSSI place l’écriture au cœur de son
                expression artistique : cinéma, séries, animation, podcasts et
                photographie narrative.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-3 border-b border-bordeaux pb-1.5 text-xs uppercase tracking-[0.22em] text-ivory transition-colors hover:text-bordeaux-soft"
              >
                Lire le portrait complet <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* E. Section contact */}
      <section className="mx-auto max-w-7xl px-6 py-28 text-center lg:px-12">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-bordeaux-soft">
            Collaborations & Productions
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-light italic text-ivory sm:text-6xl">
            « {siteConfig.contactCta} »
          </h2>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-ivory/30 px-8 py-4 text-xs uppercase tracking-[0.22em] text-ivory transition-colors hover:border-bordeaux hover:bg-bordeaux"
            >
              Prendre contact <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}