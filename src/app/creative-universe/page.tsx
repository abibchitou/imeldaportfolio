import type { Metadata } from "next";
import Image from "next/image";
import { creativeUniverseEntries } from "@/data/creative-universe";
import { isDev } from "@/lib/env";
import { Reveal } from "@/components/animations/Reveal";
import { PendingBadge } from "@/components/ui/PendingBadge";

export const metadata: Metadata = {
  title: "Univers créatif",
  description:
    "Coulisses de production, photographies de tournage, inspirations et notes d'écriture d'Imelda BATAMOUSSI.",
};

export default function CreativeUniversePage() {
  // En production, seules les entrées réellement renseignées sont affichées.
  const entries = creativeUniverseEntries.filter(
    (entry) => isDev || entry.content || entry.imageUrl
  );

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-12">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.26em] text-bordeaux-soft">Univers créatif</p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl font-light text-ivory sm:text-7xl">
          Coulisses, images & écriture
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ash">
          Un espace évolutif dédié aux photographies de tournage, aux coulisses des
          productions, aux inspirations visuelles et aux extraits d’écriture d’Imelda
          BATAMOUSSI.
        </p>
      </Reveal>

      {entries.length === 0 ? (
        <Reveal>
          <p className="mt-16 max-w-xl border-l border-bordeaux pl-6 font-serif text-2xl italic leading-relaxed text-ivory/90">
            Cet espace s’enrichira progressivement : coulisses, images et fragments d’écriture
            viendront bientôt le composer.
          </p>
        </Reveal>
      ) : (
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {entries.map((entry, idx) => (
            <Reveal key={entry.id} delay={0.07 * idx}>
              <article className="flex h-full flex-col border border-ivory/10 bg-charcoal">
                {entry.imageUrl && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={entry.imageUrl}
                      alt={entry.imageAlt ?? entry.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-8">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-bordeaux-soft">
                    {entry.label}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl text-ivory">{entry.title}</h2>
                  {entry.content ? (
                    <p className="mt-4 text-sm leading-relaxed text-ivory/85">{entry.content}</p>
                  ) : (
                    <div className="mt-5">
                      <PendingBadge label="Contenu authentique à ajouter ultérieurement" />
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
