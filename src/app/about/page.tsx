import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Reveal } from "@/components/animations/Reveal";
import { DevNote } from "@/components/ui/DevNote";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Parcours d'Imelda BATAMOUSSI, scénariste béninoise formée à l'ISMA et boursière Netflix.",
};

const editorialBlocks = [
  {
    index: "01",
    title: "Présentation personnelle",
    text: "Je suis Imelda BATAMOUSSI, scénariste béninoise.",
  },
  {
    index: "02",
    title: "Formation à l'ISMA",
    text: "Formée en réalisation télévision et cinéma à l’Institut Supérieur des Métiers de l’Audiovisuel (ISMA), j’ai acquis une compréhension concrète de la mise en image et de la fabrication des œuvres.",
  },
  {
    index: "03",
    title: "Bourse d'études Netflix",
    text: "À l’ISMA, j’ai bénéficié d’une bourse d’études de Netflix, qui a accompagné mon parcours de formation.",
  },
  {
    index: "04",
    title: "Parcours professionnel",
    text: "J’ai choisi de faire de l’écriture scénaristique mon principal domaine d’expression professionnelle. Mon activité s’étend à plusieurs formats narratifs, du cinéma au podcast, en passant par les séries d’animation. J’ai notamment participé à l’écriture de longs-métrages et de courts-métrages de fiction, ainsi qu’au développement de projets d’animation et de productions sonores.",
  },
  {
    index: "05",
    title: "Approche artistique et vision de l'écriture",
    text: "Sensible aux histoires qui révèlent la complexité des rapports humains et les réalités de nos sociétés, je puise mon inspiration dans les expériences humaines, les imaginaires et les héritages culturels.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-12">
      <Reveal>
        <p className="tag">
          À propos
        </p>
        <h1 className="mt-4 max-w-4xl font-display font-bold uppercase tracking-tight text-3xl text-ivory sm:text-5xl">
          Écrire des récits ancrés dans l’humain
        </h1>
      </Reveal>

      <div className="mt-16 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal">
              {siteConfig.media.aboutPortrait ? (
                <Image
                  src={siteConfig.media.aboutPortrait}
                  alt="Portrait professionnel d'Imelda BATAMOUSSI"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <span className="font-serif text-3xl text-ivory/25">
                    IMELDA BATAMOUSSI
                  </span>
                  <DevNote>
                    <span className="mt-3 text-xs text-ash">
                      Portrait professionnel à intégrer (public/images/portraits/)
                    </span>
                  </DevNote>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <div className="space-y-10 lg:col-span-7">
          <Reveal delay={0.1}>
            <blockquote className="space-y-5 border-l border-bordeaux pl-6 font-serif text-2xl leading-relaxed text-ivory/95">
              <p>
                « Je suis Imelda BATAMOUSSI, scénariste béninoise. Formée en réalisation
                télévision et cinéma à l’Institut Supérieur des Métiers de l’Audiovisuel
                (ISMA), où j’ai bénéficié d’une bourse d’études de Netflix, j’ai choisi
                de faire de l’écriture scénaristique mon principal domaine d’expression
                professionnelle.
              </p>
              <p>
                Mon activité s’étend à plusieurs formats narratifs, du cinéma au podcast,
                en passant par les séries d’animation. J’ai notamment participé à
                l’écriture de longs-métrages et de courts-métrages de fiction, ainsi
                qu’au développement de projets d’animation et de productions sonores.
              </p>
              <p>
                Sensible aux histoires qui révèlent la complexité des rapports humains
                et les réalités de nos sociétés, je puise mon inspiration dans les
                expériences humaines, les imaginaires et les héritages culturels. »
              </p>
            </blockquote>
          </Reveal>

          <div className="space-y-8 border-t border-ivory/10 pt-10">
            {editorialBlocks.map((block, idx) => (
              <Reveal key={block.index} delay={0.05 * idx}>
                <div className="grid gap-3 sm:grid-cols-12">
                  <span className="font-serif text-xl text-bordeaux-soft sm:col-span-2">
                    {block.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h2 className="text-xs uppercase tracking-[0.22em] text-ivory">
                      {block.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ash">
                      {block.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 rounded-full border border-ivory/25 px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:border-bordeaux hover:bg-bordeaux"
            >
              Explorer le portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}