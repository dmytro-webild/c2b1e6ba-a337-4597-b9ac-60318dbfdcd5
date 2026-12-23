"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X, Gem, Sparkles, ArrowRight, ShieldCheck, Star } from "lucide-react";

type Button = { text: string; href: string };

type NavbarHairlineRingProps = {
  brand?: string;
  logoSrc?: string;
  button?: Button;
};

const EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

const JEWELRY_PRODUCTS = [
  {
    id: "solitaire-rings",
    name: "Moissanite Solitaire Rings",
    category: "Rings",
    spec: "Solid 925 Silver • D Color VVS1",
    tag: "Best Seller",
    href: "#parts",
  },
  {
    id: "stud-earrings",
    name: "Moissanite Stud Earrings",
    category: "Earrings",
    spec: "Classic 4-Prong • GRA Certified",
    tag: "GRA Certified",
    href: "#parts",
  },
  {
    id: "pendant-necklace",
    name: "Solitaire Pendant Necklace",
    category: "Necklaces",
    spec: "Unmatched Refractive Fire",
    tag: "Signature",
    href: "#editions",
  },
  {
    id: "tennis-bracelet",
    name: "Moissanite Tennis Bracelet",
    category: "Bracelets",
    spec: "Continuous Line Setting",
    tag: "Luxury Edition",
    href: "#testimonials",
  },
];

const NAV_LINKS = [
  { label: "Jewelry Collection", href: "#collection", isDropdown: true },
  { label: "925 Silver Craft", href: "#editions" },
  { label: "Fire & Specs", href: "#parts" },
  { label: "Why Moissanite", href: "#metrics" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const NavbarHairlineRing = ({
  brand = "Montaurel",
  logoSrc,
  button = { text: "Explore Collection", href: "#collection" },
}: NavbarHairlineRingProps) => {
  const reduce = useReducedMotion();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catalogDrawerOpen, setCatalogDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        initial={reduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border text-foreground shadow-2xl py-2"
            : "bg-gradient-to-b from-background/95 via-background/60 to-transparent text-foreground py-4"
        }`}
      >
        <div className="mx-auto flex h-[4rem] w-[var(--container)] items-center justify-between gap-4 lg:h-[4.75rem]">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="group flex min-w-0 shrink-0 items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02]"
          >
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={brand}
                loading="eager"
                decoding="async"
                className="h-[1.5rem] w-auto max-w-[9rem] object-contain"
              />
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-full border border-border bg-foreground/10 text-foreground transition-colors group-hover:border-foreground">
                  <Gem className="size-3.5 text-foreground" />
                </span>
                <span className="truncate text-[length:var(--text-h3)] font-light uppercase tracking-[0.2em] text-foreground [font-family:var(--font-heading)]">
                  {brand}
                </span>
              </div>
            )}
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex lg:items-center lg:gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => {
              if (link.isDropdown) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[length:var(--text-small)] font-medium uppercase tracking-[0.12em] transition-all duration-200 ${
                        dropdownOpen
                          ? "bg-foreground text-background font-semibold shadow-md"
                          : "text-foreground/80 hover:bg-foreground/10 hover:text-foreground"
                      }`}
                    >
                      <Sparkles className="size-3.5" />
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`size-3.5 transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180 text-background" : "text-foreground/60"
                        }`}
                      />
                    </button>

                    {/* Sliding Dropdown Mega Menu */}
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="absolute left-1/2 top-full mt-2 w-[34rem] -translate-x-1/2 border border-border bg-background/95 p-4 text-foreground shadow-2xl backdrop-blur-xl"
                        >
                          <div className="mb-3 flex items-center justify-between border-b border-border pb-2 px-1">
                            <span className="text-[length:var(--text-label)] uppercase tracking-[0.2em] text-foreground/50 [font-family:var(--font-label)]">
                              Fine Jewelry Collection
                            </span>
                            <a
                              href="#collection"
                              onClick={() => setDropdownOpen(false)}
                              className="inline-flex items-center gap-1 text-[length:var(--text-small)] font-medium uppercase tracking-[0.1em] text-foreground hover:underline"
                            >
                              View All Pieces <ArrowRight className="size-3" />
                            </a>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            {JEWELRY_PRODUCTS.map((prod) => (
                              <a
                                key={prod.id}
                                href={prod.href}
                                onClick={() => setDropdownOpen(false)}
                                className="group/item flex items-start gap-3 border border-border bg-card p-2.5 transition-all duration-200 hover:border-foreground/40 hover:bg-muted"
                              >
                                <div className="flex size-9 shrink-0 items-center justify-center border border-border bg-background text-foreground group-hover/item:border-foreground/40">
                                  <Gem className="size-4 text-foreground" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] uppercase tracking-[0.15em] text-foreground/60">
                                      {prod.category}
                                    </span>
                                    <span className="border border-border bg-foreground/10 px-1.5 py-0.5 text-[8px] font-medium tracking-wider text-foreground">
                                      {prod.tag}
                                    </span>
                                  </div>
                                  <h4 className="mt-0.5 truncate text-xs font-medium text-foreground">
                                    {prod.name}
                                  </h4>
                                  <p className="mt-0.5 truncate text-[10px] text-foreground/50">
                                    {prod.spec}
                                  </p>
                                </div>
                              </a>
                            ))}
                          </div>

                          <div className="mt-3 flex items-center justify-between border border-border bg-card p-2.5">
                            <div className="flex items-center gap-2">
                              <ShieldCheck className="size-4 text-foreground" />
                              <span className="text-[11px] font-light tracking-wide text-foreground/80">
                                Solid 925 Sterling • Official GRA Lab Certified
                              </span>
                            </div>
                            <span className="text-[10px] uppercase tracking-wider text-foreground/60">
                              Free Express Delivery
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-full px-3.5 py-1.5 text-[length:var(--text-small)] font-light uppercase tracking-[0.14em] text-foreground/80 transition-all duration-200 hover:bg-foreground/10 hover:text-foreground"
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Action Button & Quick Catalog Drawer Launcher */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCatalogDrawerOpen(true)}
              className="relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-foreground/30 bg-foreground/10 px-4 py-2 text-[length:var(--text-small)] font-medium uppercase tracking-[0.12em] text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
            >
              <Sparkles className="size-3.5 animate-pulse" />
              <span>{button.text}</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              className="flex size-10 items-center justify-center rounded-full border border-border bg-foreground/10 text-foreground lg:hidden hover:bg-foreground/20"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Slide-Over Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-x-0 top-[4.5rem] z-40 border-b border-border bg-background/95 p-6 text-foreground backdrop-blur-2xl lg:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              <div className="border-b border-border pb-3">
                <span className="text-[length:var(--text-label)] uppercase tracking-[0.2em] text-foreground/50 [font-family:var(--font-label)]">
                  Jewelry Categories
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {JEWELRY_PRODUCTS.map((p) => (
                    <a
                      key={p.id}
                      href={p.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 border border-border bg-card p-2 text-xs text-foreground hover:bg-muted"
                    >
                      <Gem className="size-3.5 text-foreground shrink-0" />
                      <span className="truncate">{p.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 text-sm font-light uppercase tracking-[0.14em] text-foreground/90 hover:bg-foreground/10"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="size-4 text-foreground/40" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Quick Product Catalog Drawer */}
      <AnimatePresence>
        {catalogDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCatalogDrawerOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />

            {/* Side Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: EASE }}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-background/95 p-6 text-foreground shadow-2xl backdrop-blur-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <Gem className="size-5 text-foreground" />
                  <h3 className="text-[length:var(--text-h3)] font-light uppercase tracking-[0.18em] [font-family:var(--font-heading)]">
                    Jewelry Collection
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCatalogDrawerOpen(false)}
                  className="flex size-8 items-center justify-center rounded-full border border-border text-foreground hover:bg-foreground/10"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Quick Search & Category List */}
              <div className="my-4 flex-1 overflow-y-auto space-y-4 pr-1">
                <p className="text-[length:var(--text-small)] text-foreground/60">
                  Select a piece from our solid 925 sterling silver and GRA-certified moissanite collection:
                </p>

                <div className="space-y-3">
                  {JEWELRY_PRODUCTS.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setCatalogDrawerOpen(false)}
                      className="group flex flex-col border border-border bg-card p-3.5 transition-all duration-200 hover:border-foreground/50 hover:bg-muted"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.16em] text-foreground/50">
                          {item.category}
                        </span>
                        <span className="border border-border bg-foreground/10 px-2 py-0.5 text-[9px] font-medium tracking-wider text-foreground">
                          {item.tag}
                        </span>
                      </div>
                      <h4 className="mt-1 text-sm font-medium text-foreground">
                        {item.name}
                      </h4>
                      <p className="mt-0.5 text-xs text-foreground/60">
                        {item.spec}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-border pt-2 text-xs">
                        <span className="flex items-center gap-1 text-foreground/80">
                          <Star className="size-3 fill-foreground text-foreground" /> 5.0 Rated
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-foreground group-hover:underline">
                          View Details <ArrowRight className="size-3" />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="border border-border bg-card p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-foreground" />
                    <span className="text-xs font-medium text-foreground">
                      Montaurel Guarantee
                    </span>
                  </div>
                  <ul className="text-xs text-foreground/70 space-y-1 pl-6 list-disc">
                    <li>30-Day Money Back Refund Guarantee</li>
                    <li>Official GRA Lab Reports Included</li>
                    <li>Complimentary Express Global Tracked Delivery</li>
                  </ul>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-border pt-4">
                <a
                  href="#contact"
                  onClick={() => setCatalogDrawerOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-3 text-xs font-medium uppercase tracking-[0.16em] text-background transition-all hover:bg-foreground/90 shadow-lg"
                >
                  <span>Inquire / Contact Jewelry Specialist</span>
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarHairlineRing;
