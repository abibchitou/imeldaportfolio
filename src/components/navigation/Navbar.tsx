"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500",
          scrolled
            ? "border-ivory/15 bg-obsidian/90 backdrop-blur-sm"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="page-frame flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-serif text-lg font-medium tracking-[0.22em] text-ivory sm:text-xl"
          >
            {siteConfig.name}
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-9 md:flex">
            {mainNavigation
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "border-b py-1 text-[0.8125rem] tracking-[0.06em] transition-colors",
                    isActive(item.href)
                      ? "border-bordeaux-soft text-ivory"
                      : "border-transparent text-ivory/70 hover:text-ivory"
                  )}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={mobileOpen}
            className="meta meta-strong inline-flex h-11 items-center md:hidden"
          >
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-obsidian md:hidden"
          >
            <div className="page-frame flex h-16 w-full items-center justify-between">
              <span className="font-serif text-lg font-medium tracking-[0.22em] text-ivory">
                {siteConfig.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
                className="meta meta-strong inline-flex h-11 items-center"
              >
                Fermer
              </button>
            </div>

            <nav
              aria-label="Menu mobile"
              className="page-frame flex w-full flex-1 flex-col justify-center"
            >
              <ul className="border-t border-ivory/20">
                {mainNavigation.map((item, idx) => (
                  <li key={item.href} className="border-b border-ivory/20">
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex min-h-[4.25rem] items-baseline gap-5 py-3 font-serif text-4xl font-light transition-colors",
                        isActive(item.href) ? "italic text-bordeaux-soft" : "text-ivory"
                      )}
                    >
                      <span className="meta w-6">{String(idx + 1).padStart(2, "0")}</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="meta page-frame w-full pb-8">
              {siteConfig.role} — {siteConfig.location}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
