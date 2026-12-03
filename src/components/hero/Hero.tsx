import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/animations/Reveal";

const pillButton =
  "inline-flex min-h-12 items-center gap-3 rounded-full px-6 py-3 text-sm font-medium transition-colors";

function Tile({
  href,
  tag,
  title,
  className,
}: {
  href: string;
  tag: string;
  title: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`glow-card group relative flex min-h-[11rem] flex-col justify-between overflow-hidden rounded-3xl p-6 ${className ?? ""}`}
    >
      <div className="flex items-start justify-between">
        <span className="tag">{tag}</span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-ivory/25 text-ivory transition-colors group-hover:border-ivory group-hover:bg-ivory group-hover:text-obsidian">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <p className="font-display text-2xl font-bold uppercase leading-[1.05] tracking-tight text-ivory">
        {title}
      </p>
    </Link>
  );
}

export function Hero() {
  return (
    <section className="mx-auto max-w-[88rem] px-3 pb-4 pt-24 sm:px-6">
      <div className="grid gap-3 lg:grid-cols-12">
        {/* Carte principale */}
        <div className="glow-card relative flex min-h-[32rem] items-end overflow-hidden rounded-[2rem] p-7 sm:p-12 lg:col-span-9 lg:min-h-[36rem]">
          {siteConfig.media.heroPortrait && (
            <>
              <Image
                src={siteConfig.media.heroPortrait}
                alt="Imelda BATAMOUSSI, scénariste et autrice"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 75vw"
                className="object-cover object-center opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/35 to-transparent" />
            </>
          )}

          <div className="relative max-w-3xl">
            <Reveal delay={0.05}>
              <span className="tag">{siteConfig.role}</span>
            </Reveal>

            <h1 className="mt-6 font-display font-bold uppercase leading-[1.04] tracking-tight">
              <Reveal delay={0.12}>
                <span className="block text-4xl text-bordeaux-soft sm:text-6xl">
                  Imelda
                  <br />
                  Batamoussi
                </span>
              </Reveal>
              <Reveal delay={0.22}>
                <span className="mt-4 block text-xl text-ivory sm:text-3xl">{siteConfig.tagline}</span>
              </Reveal>
            </h1>

            <Reveal delay={0.32}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70">{siteConfig.shortBio}</p>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/portfolio"
                  className={`${pillButton} bg-ivory text-obsidian hover:bg-bordeaux-soft`}
                >
                  Découvrir mes œuvres <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className={`${pillButton} border border-ivory/30 text-ivory hover:border-ivory`}
                >
                  Mon parcours
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Colonne de droite */}
        <div className="grid gap-3 lg:col-span-3 lg:grid-rows-2">
          <Tile
            href="/portfolio"
            tag="Portfolio"
            title={`${projects.length} œuvres, du cinéma au podcast`}
            className="min-h-[14rem]"
          />
          <Tile
            href="/creative-universe"
            tag="Univers créatif"
            title="Coulisses, images & écriture"
            className="min-h-[14rem]"
          />
        </div>

        {/* Rangée du bas */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-charcoal p-6 lg:col-span-4">
          <div className="flex flex-wrap gap-2">
            <span className="tag">Cinéma</span>
            <span className="tag">Séries</span>
            <span className="tag">Animation</span>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ivory/70">
            Longs-métrages et courts-métrages de fiction, séries audiovisuelles et projets
            d’animation.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-charcoal p-6 lg:col-span-5">
          <div className="flex flex-wrap gap-2">
            <span className="tag">Podcast</span>
            <span className="tag">Photographie narrative</span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ivory/70">
            Productions sonores et textes accompagnant des projets de photographie narrative.
          </p>
        </div>

        <Tile href="/contact" tag="Contact" title="Et si nous racontions une histoire ?" className="lg:col-span-3" />
      </div>
    </section>
  );
}
