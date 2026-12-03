import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { Plate } from "@/components/ui/Plate";
import { Reveal, RevealFrame } from "@/components/animations/Reveal";

export function Hero() {
  return (
    <section className="page-frame overflow-x-clip pt-20 lg:pt-24">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:grid-rows-1 lg:gap-x-8">
        {/* Portrait : grand bloc décentré à droite */}
        <RevealFrame className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <Plate
            src={siteConfig.media.heroPortrait}
            alt="Imelda BATAMOUSSI, scénariste et autrice"
            ratio="aspect-[4/5] lg:aspect-auto"
            className="lg:h-[calc(100svh-7rem)] lg:min-h-[38rem] lg:max-h-[58rem]"
            sizes="(max-width: 1024px) 100vw, 58vw"
            priority
            objectPosition="50% 20%"
            hint="Portrait principal à intégrer : siteConfig.media.heroPortrait (public/images/portraits/)"
          >
            <div className="scrim-bottom" aria-hidden="true" />
          </Plate>
        </RevealFrame>

        {/* Nom : chevauche le portrait, composition volontairement asymétrique */}
        <div className="pointer-events-none relative z-10 -mt-[0.5em] flex flex-col justify-between text-[17vw] sm:text-[14.5vw] lg:col-span-12 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:pb-6 lg:text-[clamp(7rem,12.6vw,13.5rem)]">
          <p className="meta meta-strong pointer-events-auto hidden pt-1 text-[0.75rem] lg:block">
            {siteConfig.role}
          </p>
          <h1 className="font-serif font-light leading-[0.84] tracking-[-0.03em] text-ivory">
            <Reveal delay={0.3}>
              <span className="block">Imelda</span>
            </Reveal>
            <Reveal delay={0.5}>
              <span className="ml-[0.5em] block font-normal italic lg:ml-[0.9em]">
                Batamoussi
              </span>
            </Reveal>
          </h1>
        </div>
      </div>

      {/* Bande de présentation */}
      <Reveal delay={0.7}>
        <div className="rule mt-10" />
        <div className="grid gap-6 pt-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <p className="meta meta-strong lg:hidden">{siteConfig.role}</p>
            <p className="meta mt-1 lg:mt-0">{siteConfig.location}</p>
          </div>
          <p className="max-w-xl font-serif text-2xl font-light italic leading-snug text-ivory sm:text-3xl md:col-span-6">
            {siteConfig.tagline}
          </p>
          <div className="md:col-span-3 md:text-right">
            <Link href="/portfolio" className="link-text">
              Découvrir les œuvres <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
