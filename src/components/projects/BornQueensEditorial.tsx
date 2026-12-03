"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { NarrativePhotoItem } from "@/data/projects";
import { isDev } from "@/lib/env";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { DevNote } from "@/components/ui/DevNote";
import { LightboxViewer, type LightboxImageItem } from "@/components/gallery/LightboxGallery";

export function BornQueensEditorial({ items }: { items: NarrativePhotoItem[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // En production, seules les planches réellement renseignées (image ou texte) sont affichées.
  const visibleItems = items.filter((item) => isDev || item.imageUrl || item.textExcerpt);
  if (visibleItems.length === 0) return null;

  // Visionneuse : uniquement les planches qui ont une photographie
  const lightboxItems: LightboxImageItem[] = visibleItems
    .filter((item) => item.imageUrl)
    .map((item) => ({
      id: item.id,
      src: item.imageUrl as string,
      alt: item.imageAlt,
      caption: item.captionTitle,
    }));

  const openLightbox = (itemId: string) => {
    const index = lightboxItems.findIndex((entry) => entry.id === itemId);
    if (index >= 0) setLightboxIndex(index);
  };

  return (
    <section className="space-y-16 border-t border-ivory/10 pt-14">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.24em] text-bordeaux-soft">
          Narration visuelle & écriture
        </p>
        <h2 className="mt-3 font-serif text-3xl text-ivory sm:text-4xl">
          L’image et le mot en dialogue
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-ash">
          Dans BORN QUEENS, la contribution d’Imelda BATAMOUSSI porte exclusivement sur
          l’écriture des textes qui accompagnent et prolongent la lecture des photographies.
        </p>
      </div>

      <div className="space-y-20">
        {visibleItems.map((item, idx) => (
          <article key={item.id} className="grid items-center gap-10 lg:grid-cols-12">
            <div className={idx % 2 === 1 ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
              <div className="relative aspect-[4/3] overflow-hidden border border-ivory/10 bg-charcoal">
                {item.imageUrl ? (
                  <button
                    type="button"
                    onClick={() => openLightbox(item.id)}
                    aria-label={`Agrandir : ${item.imageAlt}`}
                    className="group absolute inset-0 block h-full w-full"
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-obsidian/70 text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                    <span className="font-serif text-3xl text-ivory/25">{item.captionTitle}</span>
                    <DevNote>
                      <span className="mt-2 text-xs text-ash">
                        Photographie officielle à intégrer (droits vérifiés)
                      </span>
                    </DevNote>
                  </div>
                )}
              </div>
            </div>

            <div className={idx % 2 === 1 ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"}>
              <p className="text-xs uppercase tracking-[0.22em] text-bordeaux-soft">
                {item.captionTitle}
              </p>
              {item.textExcerpt ? (
                <blockquote className="mt-4 border-l border-bordeaux pl-6 font-serif text-2xl italic leading-relaxed text-ivory">
                  {item.textExcerpt}
                </blockquote>
              ) : (
                <DevNote>
                  <div className="mt-4 border-l border-ivory/15 pl-6">
                    <PendingBadge label="Texte original d'Imelda à intégrer" />
                    <p className="mt-3 text-sm text-ash">
                      Espace réservé au texte d’accompagnement authentique rédigé par Imelda
                      BATAMOUSSI.
                    </p>
                  </div>
                </DevNote>
              )}
            </div>
          </article>
        ))}
      </div>

      {lightboxIndex !== null && (
        <LightboxViewer
          items={lightboxItems}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
}
