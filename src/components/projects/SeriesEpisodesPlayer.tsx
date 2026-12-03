"use client";

import { useState } from "react";
import type { SeriesEpisode } from "@/data/projects";
import { VideoEmbed } from "@/components/video/VideoEmbed";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { isDev } from "@/lib/env";
import { cn } from "@/lib/utils";

export function SeriesEpisodesPlayer({ episodes }: { episodes: SeriesEpisode[] }) {
  const [activeNumber, setActiveNumber] = useState(episodes[0]?.number ?? 1);

  if (episodes.length === 0) return null;

  const current = episodes.find((episode) => episode.number === activeNumber) ?? episodes[0];

  return (
    <section className="border-t border-ivory/10 pt-12">
      <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-ivory">
        Épisodes ({episodes.length})
      </h2>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        {/* Lecteur */}
        <div className="lg:col-span-8">
          {/* key = remet l'état « lecture » à zéro quand on change d'épisode */}
          {current.videoUrl || isDev ? (
            <VideoEmbed
              key={current.number}
              video={{
                title: current.title,
                platform: "youtube",
                url: current.videoUrl,
                note: "Lien YouTube de cet épisode à intégrer.",
              }}
            />
          ) : (
            <div className="flex aspect-video items-center justify-center rounded-3xl border border-ivory/10 bg-charcoal p-6 text-center">
              <p className="font-serif text-xl text-ivory/80">Cet épisode sera bientôt disponible.</p>
            </div>
          )}

          <div className="mt-6">
            <p className="font-serif text-2xl text-ivory">{current.title}</p>
            {current.duration && (
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ash">
                Durée : {current.duration}
              </p>
            )}
            {current.synopsis ? (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/85">
                {current.synopsis}
              </p>
            ) : (
              <div className="mt-4">
                <PendingBadge label="Synopsis de l'épisode à renseigner" />
              </div>
            )}
          </div>
        </div>

        {/* Liste des épisodes */}
        <ol className="divide-y divide-ivory/10 border-y border-ivory/10 lg:col-span-4">
          {episodes.map((episode) => {
            const isActive = episode.number === current.number;
            return (
              <li key={episode.number}>
                <button
                  type="button"
                  onClick={() => setActiveNumber(episode.number)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 px-1 py-4 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-[-2px] focus-visible:outline-ivory",
                    isActive ? "text-ivory" : "text-ash hover:text-ivory"
                  )}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={cn(
                        "font-serif text-lg",
                        isActive ? "text-bordeaux-soft" : "text-ash/60"
                      )}
                    >
                      {episode.number}
                    </span>
                    {episode.title}
                  </span>
                  {!episode.videoUrl && (
                    <span className="text-[11px] uppercase tracking-[0.16em] text-ash">
                      Bientôt
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
