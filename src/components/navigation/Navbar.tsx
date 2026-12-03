"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const links = mainNavigation.filter((item) => item.href !== "/contact");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      <header className="fixed inset-x-0 top-3 z-40 px-3 sm:px-6">
        <div
          className={cn(
            "mx-auto flex max-w-[88rem] items-center justify-between rounded-full border py-2 pl-6 pr-2.5 backdrop-blur-md transition-colors duration-500",
            scrolled ? "border-ivory/15 bg-obsidian/85" : "border-ivory/10 bg-obsidian/45"
          )}
        >
          <Link
            href="/"
            className="font-display text-base font-bold tracking-tight text-ivory transition-opacity hover:opacity-80 sm:text-lg"
          >
            {siteConfig.name}
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition-colors",
                  isActive(item.href)
                    ? "bg-ivory/10 text-ivory"
                    : "text-ivory/65 hover:bg-ivory/5 hover:text-ivory"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className={cn(
                "ml-2 rounded-full border px-5 py-2 text-sm transition-colors",
                isActive("/contact")
                  ? "border-ivory bg-ivory text-obsidian"
                  : "border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-obsidian"
              )}
            >
              Contact
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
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
            className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian px-6 py-8 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-base font-bold tracking-tight text-ivory">
                {siteConfig.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Menu mobile" className="flex flex-col gap-3">
              {mainNavigation.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "block font-display text-3xl font-bold uppercase tracking-tight transition-colors",
                      isActive(item.href) ? "text-bordeaux-soft" : "text-ivory hover:text-bordeaux-soft"
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <p className="text-sm text-ash">{siteConfig.role}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
