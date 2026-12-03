import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { PortfolioGrid } from "@/components/projects/PortfolioGrid";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Œuvres et collaborations d'Imelda BATAMOUSSI : cinéma, séries, animation, podcast et photographie narrative.",
};

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 lg:px-12">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.26em] text-bordeaux-soft">
          Portfolio
        </p>
        <h1 className="mt-4 font-serif text-5xl font-light text-ivory sm:text-7xl">
          Œuvres & Collaborations
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ash">
          Longs-métrages, web-série, podcast et écriture pour photographie narrative.
        </p>
      </Reveal>

      <div className="mt-14">
        <PortfolioGrid projects={projects} />
      </div>
    </div>
  );
}