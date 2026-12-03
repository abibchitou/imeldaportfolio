"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Reveal } from "@/components/animations/Reveal";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Parallax très léger : l'arrière-plan descend un peu moins vite que le contenu
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-end overflow-hidden bg-obsidian pb-20 pt-36 lg:pb-28"
    >
      <motion.div
        aria-hidden={!siteConfig.media.heroPortrait}
        style={reduceMotion ? undefined : { y }}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 -top-[14%] bottom-0"
      >
        {siteConfig.media.heroPortrait ? (
          <Image
            src={siteConfig.media.heroPortrait}
            alt="Imelda BATAMOUSSI, scénariste et autrice"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_72%_28%,rgba(118,45,54,0.22),transparent_48%),linear-gradient(180deg,#151515_0%,#0B0B0B_100%)]" />
        )}
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-obsidian/30" />

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-12">
        <Reveal delay={0.05}>
          <p className="text-xs uppercase tracking-[0.28em] text-bordeaux-soft">{siteConfig.role}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <h1 className="mt-4 font-serif text-5xl font-light tracking-[0.04em] text-ivory sm:text-7xl lg:text-8xl">
            {siteConfig.name}
          </h1>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-6 max-w-3xl font-serif text-2xl italic leading-snug text-ivory/95 sm:text-4xl">
            « {siteConfig.tagline} »
          </p>
        </Reveal>

        <Reveal delay={0.35}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ash sm:text-lg">
            {siteConfig.shortBio}
          </p>
        </Reveal>

        <Reveal delay={0.45}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/portfolio"
              className="inline-flex min-h-12 items-center gap-3 border border-ivory bg-ivory px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-obsidian transition-colors hover:border-bordeaux hover:bg-bordeaux hover:text-ivory"
            >
              Découvrir mes œuvres <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center gap-3 border border-ivory/25 px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:border-ivory"
            >
              Mon parcours
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
