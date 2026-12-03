import Link from "next/link";
import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { DevNote } from "@/components/ui/DevNote";

export function Footer() {
  const activeSocials = siteConfig.socials.filter((s) => Boolean(s.href));

  return (
    <footer className="mt-24 border-t border-ivory/25">
      <div className="page-frame pb-10 pt-14">
        <p className="font-serif text-[clamp(2.5rem,9.5vw,9rem)] font-light leading-[0.9] tracking-[-0.02em] text-ivory">
          Imelda <em className="font-normal">Batamoussi</em>
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <p className="meta md:col-span-4">
            {siteConfig.role}
            <br />
            {siteConfig.location}
          </p>

          <nav aria-label="Navigation de pied de page" className="md:col-span-4">
            <ul className="space-y-1">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-sm text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-2 text-sm text-ivory/80 md:col-span-4">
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
                  <p className="meta">Email professionnel : à configurer</p>
                </DevNote>
                <Link href="/contact" className="block transition-colors hover:text-ivory">
                  Écrire à Imelda
                </Link>
              </>
            )}

            {activeSocials.length > 0 ? (
              <ul className="flex flex-wrap gap-x-6 pt-2">
                {activeSocials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center text-xs tracking-[0.12em] text-ash transition-colors hover:text-ivory"
                    >
                      {social.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <DevNote>
                <p className="meta">Réseaux sociaux : liens à configurer</p>
              </DevNote>
            )}
          </div>
        </div>

        <div className="rule mt-14" />
        <div className="meta mt-5 flex flex-col justify-between gap-2 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p>Scénario &amp; écriture narrative</p>
        </div>
      </div>
    </footer>
  );
}
