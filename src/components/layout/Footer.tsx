import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { DevNote } from "@/components/ui/DevNote";

export function Footer() {
  const activeSocials = siteConfig.socials.filter((s) => Boolean(s.href));

  return (
    <footer className="border-t border-ivory/10 bg-obsidian">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl tracking-[0.14em] text-ivory">
              {siteConfig.name}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.24em] text-bordeaux-soft">
              {siteConfig.role}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ash">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.22em] text-ash">Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-ash">Contact & Réseaux</p>
            <div className="mt-4 space-y-3 text-sm text-ivory/80">
              {siteConfig.contact.email ? (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="block transition-colors hover:text-ivory"
                >
                  {siteConfig.contact.email}
                </a>
              ) : (
                <>
                  <DevNote>
                    <p className="text-xs text-ash">Email professionnel : à configurer</p>
                  </DevNote>
                  <Link href="/contact" className="block transition-colors hover:text-ivory">
                    Écrire à Imelda
                  </Link>
                </>
              )}

              {activeSocials.length > 0 ? (
                <div className="flex flex-wrap gap-4 pt-2">
                  {activeSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-ash transition-colors hover:text-ivory"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              ) : (
                <DevNote>
                  <p className="text-xs text-ash">Réseaux sociaux : liens à configurer</p>
                </DevNote>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ash sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.</p>
          <p>Portfolio cinématographique — Scénario & Écriture narrative</p>
        </div>
      </div>
    </footer>
  );
}