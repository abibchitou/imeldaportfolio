import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { isDev } from "@/lib/env";
import { VideoEmbed } from "@/components/video/VideoEmbed";
import { SeriesEpisodesPlayer } from "@/components/projects/SeriesEpisodesPlayer";
import { BornQueensEditorial } from "@/components/projects/BornQueensEditorial";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { DevNote } from "@/components/ui/DevNote";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable" };

  return {
    title: project.title,
    description: `${project.title} — ${project.format} (${project.category}). Imelda BATAMOUSSI.`,
    alternates: { canonical: `/portfolio/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  // En production, on n'affiche que les informations réellement renseignées.
  const videos = (project.videos ?? []).filter((video) => isDev || video.url);
  const credits = project.credits.filter((credit) => isDev || credit.name);
  const showSynopsis = Boolean(project.synopsis) || isDev;
  const showCredits = credits.length > 0;

  return (
    <article className="mx-auto max-w-6xl px-6 pb-28 pt-32 lg:px-12">
      <Link
        href="/portfolio"
        className="inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.2em] text-ash transition-colors hover:text-ivory"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Retour au portfolio
      </Link>

      <header className="mt-6 border-b border-ivory/10 pb-10">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.22em]">
          <span className="text-bordeaux-soft">{project.category}</span>
          <span className="text-ash" aria-hidden="true">/</span>
          <span className="text-ash">{project.format}</span>
          {project.year && (
            <>
              <span className="text-ash" aria-hidden="true">/</span>
              <span className="text-ash">{project.year}</span>
            </>
          )}
        </p>
        <DevNote>
          {!project.year && (
            <p className="mt-2">
              <PendingBadge label="Année à renseigner" />
            </p>
          )}
        </DevNote>

        <h1 className="mt-4 font-display font-bold uppercase tracking-tight text-3xl text-ivory sm:text-5xl">
          {project.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {project.imeldaContribution && (
            <p className="text-sm text-ivory/90">
              <span className="text-ash">Contribution : </span>
              {project.imeldaContribution}
            </p>
          )}
          {project.contributionStatus === "to-confirm" && (
            <PendingBadge label="Contribution et crédits exacts à confirmer" />
          )}
        </div>
      </header>

      {/* Visuel principal / Affiche */}
      <div className="mt-12 overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal">
        <div className="relative aspect-[16/9] w-full">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={`Visuel principal de ${project.title}`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-charcoal via-obsidian to-[#1B1214] p-8 text-center">
              <span className="font-serif text-4xl tracking-[0.12em] text-ivory/20 sm:text-6xl">
                {project.title}
              </span>
              <DevNote>
                <span className="mt-3 text-xs text-ash">
                  Affiche ou visuel officiel à intégrer (public/images/projects/)
                </span>
              </DevNote>
            </div>
          )}
        </div>
      </div>

      {/* Synopsis & crédits */}
      {(showSynopsis || showCredits) && (
        <section className="mt-14 grid gap-12 lg:grid-cols-12">
          {showSynopsis && (
            <div className={showCredits ? "lg:col-span-7" : "lg:col-span-12"}>
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ivory">Synopsis</h2>
              {project.synopsis ? (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/90">
                  {project.synopsis}
                </p>
              ) : (
                <div className="mt-4">
                  <PendingBadge label="Synopsis à renseigner" />
                </div>
              )}

              {project.editorialNotes && (
                <DevNote>
                  <p className="mt-6 border-l border-bordeaux/60 pl-4 text-sm text-ash">
                    Note interne : {project.editorialNotes}
                  </p>
                </DevNote>
              )}
            </div>
          )}

          {showCredits && (
            <div className={showSynopsis ? "lg:col-span-5" : "lg:col-span-6"}>
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ivory">
                Crédits de production
              </h2>
              <dl className="mt-4 divide-y divide-ivory/10 border-y border-ivory/10">
                {credits.map((credit, idx) => (
                  <div key={idx} className="flex justify-between gap-4 py-3 text-sm">
                    <dt className="text-ash">{credit.role}</dt>
                    <dd className="text-right text-ivory">
                      {credit.name ?? <span className="text-ash">À renseigner</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>
      )}

      {/* Vidéos (bandes-annonces, extraits, Drive, TikTok) */}
      {videos.length > 0 && (
        <section className="mt-16 space-y-10 border-t border-ivory/10 pt-12">
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ivory">
            Médias & extraits
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {videos.map((video, idx) => (
              <VideoEmbed key={idx} video={video} />
            ))}
          </div>
        </section>
      )}

      {/* Cas spécifique : web-série */}
      {project.episodes && project.episodes.length > 0 && (
        <div className="mt-16">
          <SeriesEpisodesPlayer episodes={project.episodes} />
        </div>
      )}

      {/* Cas spécifique : photographie narrative */}
      {project.narrativeGallery && project.narrativeGallery.length > 0 && (
        <div className="mt-16">
          <BornQueensEditorial items={project.narrativeGallery} />
        </div>
      )}

      <div className="mt-20 border-t border-ivory/10 pt-10">
        <Link
          href="/portfolio"
          className="inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:text-bordeaux-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Revenir à l’ensemble des œuvres
        </Link>
      </div>
    </article>
  );
}
