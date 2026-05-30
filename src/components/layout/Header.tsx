"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, X, Menu, ChevronDown, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { BUSINESS, NAV_LINKS } from "@/lib/constants";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isTransparent = isHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-forest shadow-[0_2px_24px_rgba(27,58,43,0.18)] backdrop-blur-md py-3"
            : isHome
            ? "bg-transparent py-5"
            : "bg-forest py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="A Little Bit Of Everything Lawncare — Home"
          >
            <div className="w-9 h-9 bg-lime rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
              <Leaf size={18} className="text-forest" aria-hidden />
            </div>
            <div className="leading-tight">
              <span className="font-display font-bold text-cream text-sm block tracking-tight">
                A Little Bit Of Everything
              </span>
              <span className="font-body text-cream/60 text-xs tracking-[0.1em] uppercase">
                Lawncare · Lake Wales, FL
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "font-body font-medium text-sm px-4 py-2 rounded-lg transition-colors duration-200 relative group",
                    active ? "text-lime" : "text-cream/80 hover:text-cream hover:bg-cream/10"
                  )}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-lime rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-2 font-body font-semibold text-sm text-cream/80 hover:text-cream transition-colors px-3 py-2"
            >
              <Phone size={15} aria-hidden />
              {BUSINESS.phone}
            </a>
            <Link
              href="/contact"
              className="bg-lime text-forest font-body font-bold text-sm px-5 py-2.5 rounded-full hover:bg-lime/90 hover:-translate-y-0.5 transition-all duration-200 shadow-[0_4px_12px_rgba(168,224,99,0.3)]"
            >
              Free Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-cream p-2 rounded-lg hover:bg-cream/10 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-charcoal/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-forest flex flex-col p-6 lg:hidden"
            >
              {/* Close */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <Leaf size={16} className="text-lime" aria-hidden />
                  <span className="font-display font-bold text-cream text-sm">ALBOE Lawncare</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-cream/70 hover:text-cream p-1"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex flex-col gap-1 flex-1" aria-label="Mobile navigation">
                {NAV_LINKS.map(({ label, href }) => {
                  const active = pathname === href || (href !== "/" && pathname.startsWith(href));
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={cn(
                        "font-body font-medium text-base px-4 py-3 rounded-xl transition-colors",
                        active
                          ? "bg-lime/15 text-lime"
                          : "text-cream/80 hover:text-cream hover:bg-cream/10"
                      )}
                    >
                      {label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex flex-col gap-3 pt-6 border-t border-cream/10">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-3 font-body font-semibold text-cream bg-fairway rounded-xl px-5 py-3 justify-center hover:bg-fairway/90 transition-colors"
                >
                  <Phone size={16} aria-hidden />
                  {BUSINESS.phone}
                </a>
                <Link
                  href="/contact"
                  className="bg-lime text-forest font-body font-bold text-base px-5 py-3 rounded-xl text-center hover:bg-lime/90 transition-colors"
                >
                  Get a Free Quote
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
