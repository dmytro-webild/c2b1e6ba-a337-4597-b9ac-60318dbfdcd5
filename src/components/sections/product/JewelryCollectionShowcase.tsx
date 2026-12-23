"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Gem, Sparkles, ArrowUpRight, ShieldCheck, Star } from "lucide-react";
import Media from "@/components/kit/Media";

const EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export interface JewelryItem {
  id: string;
  name: string;
  category: "Rings" | "Earrings" | "Necklaces" | "Bracelets";
  tag: string;
  metal: string;
  stone: string;
  grade: string;
  fireRating: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

const PRODUCTS: JewelryItem[] = [
  {
    id: "solitaire-ring",
    name: "Moissanite Solitaire Ring",
    category: "Rings",
    tag: "GRA Certified • VVS1",
    metal: "Solid 925 Sterling Silver",
    stone: "D Color VVS1 Moissanite",
    grade: "GRA Certified",
    fireRating: "2.65 Refractive Index",
    description: "Classic solitaire ring featuring precision-cut VVS1 D-color moissanite set in a heavy, polished 925 sterling silver band.",
    imageSrc: "https://img.b2bpic.net/free-photo/luxury-shine-diamonds-digital-art_23-2151695052.jpg",
    imageAlt: "Luxury shine diamonds digital art",
    href: "#parts",
  },
  {
    id: "stud-earrings",
    name: "Moissanite Solitaire Stud Earrings",
    category: "Earrings",
    tag: "Classic 4-Prong",
    metal: "Hypoallergenic 925 Silver",
    stone: "Twin D Color Moissanite",
    grade: "GRA Lab Report",
    fireRating: "9.25 Mohs Hardness",
    description: "Ultra-brilliant stud earrings with secure double-notch posts and solid 925 silver 4-prong baskets engineered for daily wear.",
    imageSrc: "https://img.b2bpic.net/free-photo/attractive-black-haired-lady-with-pale-skin-looking-up-indoor-photo-debonair-girl-with-green-leaf-hair_197531-13998.jpg",
    imageAlt: "Attractive black-haired lady with pale skin looking up. Indoor photo of debonair girl with green leaf in hair.",
    href: "#parts",
  },
  {
    id: "solitaire-necklace",
    name: "Moissanite Solitaire Pendant Necklace",
    category: "Necklaces",
    tag: "Signature Fire",
    metal: "Italian 925 Silver Chain",
    stone: "Pendant Solitaire Moissanite",
    grade: "VVS1 Clarity",
    fireRating: "Maximum Light Dispersion",
    description: "An elegant solitaire pendant floating on a diamond-cut 925 sterling silver chain, capturing light with unmatched refractive fire.",
    imageSrc: "https://img.b2bpic.net/free-photo/jewelry-lifestyle-flat-layout-with-place-text-jewellery-background-mockup-banner-fashion-accessories_460848-12587.jpg",
    imageAlt: "Jewelry lifestyle flat layout with place for text Jewellery background mockup banner Fashion accessories",
    href: "#editions",
  },
  {
    id: "tennis-bracelet",
    name: "Moissanite Line Tennis Bracelet",
    category: "Bracelets",
    tag: "Luxury Edition",
    metal: "Solid 925 Silver Line",
    stone: "Full Line D-Color Moissanite",
    grade: "GRA Certified",
    fireRating: "Continuous Brilliance",
    description: "A continuous band of hand-set D-color VVS1 moissanite stones with a double safety clasp for effortless luxury elegance.",
    imageSrc: "https://img.b2bpic.net/free-photo/luxury-jewellery-display_23-2151921944.jpg",
    imageAlt: "Luxury jewellery on display",
    href: "#testimonials",
  },
];

const CATEGORIES = ["All Collection", "Rings", "Earrings", "Necklaces", "Bracelets"] as const;

export default function JewelryCollectionShowcase() {
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<typeof CATEGORIES[number]>("All Collection");

  const filteredProducts = PRODUCTS.filter(
    (item) => activeCategory === "All Collection" || item.category === activeCategory
  );

  return (
    <section id="collection" data-section="collection" className="relative py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/5 px-3.5 py-1 text-[length:var(--text-label)] uppercase tracking-[0.2em] text-foreground/80 [font-family:var(--font-label)]">
              <Sparkles className="size-3 text-foreground" />
              <span>Montaurel Catalog</span>
            </div>
            <h2 className="mt-3 text-[length:var(--text-h1)] font-light uppercase leading-[0.85] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)]">
              Fine Jewelry Collection
            </h2>
            <p className="mt-2 max-w-xl text-[length:var(--text-body)] text-foreground/70">
              Handcrafted solid 925 sterling silver and GRA-certified moissanite. Higher refractive brilliance than traditional diamond with 9.25 Mohs durability.
            </p>
          </div>

          <div className="flex items-center gap-2 text-[length:var(--text-small)] text-foreground/60">
            <ShieldCheck className="size-4 text-foreground" />
            <span>GRA Certified • Free Global Shipping</span>
          </div>
        </div>

        {/* Quick Category Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-border pb-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[length:var(--text-small)] uppercase tracking-[0.14em] transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-foreground text-background font-medium shadow-md"
                  : "border border-border bg-foreground/5 text-foreground/70 hover:border-foreground/50 hover:bg-foreground/15 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Jewelry Products Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((item, index) => (
            <motion.div
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between border border-border bg-card p-5 transition-all duration-300 hover:border-foreground/40 hover:bg-muted"
            >
              {/* Product Top Info */}
              <div>
                <div className="relative aspect-square w-full overflow-hidden border border-border bg-background">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 rounded-full border border-border bg-background/80 px-2.5 py-1 text-[9px] uppercase tracking-wider text-foreground backdrop-blur-md">
                    {item.tag}
                  </div>
                  <div className="absolute top-2.5 right-2.5 flex size-8 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-foreground group-hover:text-background">
                    <Gem className="size-4" />
                  </div>
                </div>

                <div className="mt-4">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-foreground/50 [font-family:var(--font-label)]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-[length:var(--text-h3)] font-light leading-snug text-foreground [font-family:var(--font-heading)]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-foreground/70 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Specs List & Action CTA */}
              <div className="mt-5 pt-3 border-t border-border space-y-3">
                <div className="space-y-1 text-[11px] text-foreground/60">
                  <div className="flex items-center justify-between">
                    <span>Base Metal:</span>
                    <span className="text-foreground font-medium">{item.metal}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Gemstone:</span>
                    <span className="text-foreground font-medium">{item.stone}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Brilliance:</span>
                    <span className="text-foreground font-medium">{item.fireRating}</span>
                  </div>
                </div>

                <a
                  href={item.href}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-foreground/30 bg-foreground/5 py-2.5 text-xs uppercase tracking-[0.14em] text-foreground transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background group-hover:font-medium"
                >
                  <span>Explore Specs</span>
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-12 border border-border bg-card p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-foreground/10 text-foreground">
              <Star className="size-6 text-foreground fill-foreground" />
            </div>
            <div>
              <h4 className="text-[length:var(--text-h3)] font-light text-foreground uppercase tracking-wider [font-family:var(--font-heading)]">
                Uncompromising Quality Guarantee
              </h4>
              <p className="text-[length:var(--text-body)] text-foreground/70 mt-0.5">
                Every piece comes with official GRA lab report certificates, solid 925 sterling hallmark, and 30-day money-back guarantee.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="shrink-0 rounded-full bg-foreground px-6 py-3 text-[length:var(--text-small)] font-medium uppercase tracking-[0.16em] text-background transition-all hover:bg-foreground/90"
          >
            Inquire Jewelry Piece
          </a>
        </div>
      </div>
    </section>
  );
}
