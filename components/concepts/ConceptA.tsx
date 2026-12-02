"use client";

import Image from "next/image";
import { brand } from "@/lib/brand";
import {
  featuredProducts,
  formatSamplePrice,
  heroImages,
  products,
  sampleTestimonials,
} from "@/lib/products";
import { Breadcrumbs, buildPageCrumbs } from "@/components/shared/Breadcrumbs";
import { HeroBanner } from "@/components/shared/HeroBanner";
import { ProductCard } from "@/components/shared/ProductCard";
import { SampleBadge } from "@/components/shared/SampleBadge";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SilverRatesView } from "@/components/shared/SilverRatesView";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import type { ConceptProps } from "./types";

const links = [
  { id: "home" as const, label: "Home" },
  { id: "shop" as const, label: "Collection" },
  { id: "about" as const, label: "Our story" },
  { id: "contact" as const, label: "Contact" },
];

/** Persona A - Classic Luxury: brand navy, Baskerville, silver foil accents */
const crumbLabels = {
  shop: "Collection",
  about: "Our story",
  contact: "Contact",
};

export function ConceptA({
  page,
  onNavigate,
  onBack,
  activeProduct,
  onOpenProduct,
}: ConceptProps) {
  const headerTone = page === "home" ? "overlay" : "solid-navy";
  const crumbs = buildPageCrumbs({
    page,
    labels: crumbLabels,
    productName: activeProduct.name,
    onNavigate,
  });

  return (
    <div
      className={`relative bg-[#181049] text-[#F4F4F6] [--font-display:var(--font-baskerville)] ${
        page === "product" ? "h-svh overflow-hidden" : "min-h-dvh"
      }`}
    >
      <SiteHeader
        page={page}
        onNavigate={onNavigate}
        links={links}
        logoSrc={brand.logos.light}
        tone={headerTone}
      />

      {page === "home" && (
        <>
          <HeroBanner
            src={heroImages.A}
            alt="Nithyam silver craft - Krishna jhoola detail"
            position="center 40%"
            overlayClassName="bg-[radial-gradient(ellipse_at_center,rgba(24,16,73,0.2)_0%,rgba(24,16,73,0.78)_75%)]"
          >
            <div className="flex flex-1 flex-col items-center justify-end px-6 pb-16 pt-28 text-center sm:pb-20 md:pb-24">
              <p className="mb-4 font-[family-name:var(--font-cinzel)] text-[10px] uppercase tracking-[0.36em] text-[#C0C0C8] animate-[fadeUp_700ms_ease_both]">
                Introducing
              </p>
              <h1 className="max-w-2xl font-[family-name:var(--font-baskerville)] text-3xl leading-snug tracking-[0.04em] text-white animate-[fadeUp_900ms_ease_both] sm:text-4xl md:text-5xl">
                Silver, crafted to perfection.
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
                Handcrafted Silver by PMJ Jewels - ceremonial pieces for the home.
              </p>
              <button
                type="button"
                onClick={() => onNavigate("shop")}
                className="mt-8 border border-[#C0C0C8] bg-[#C0C0C8]/10 px-7 py-3.5 font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.22em] text-[#C0C0C8] transition hover:bg-[#C0C0C8] hover:text-[#181049]"
              >
                Explore the collection
              </button>
            </div>
          </HeroBanner>

          <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-24">
            <div className="mx-auto max-w-xl text-center">
              <p className="font-[family-name:var(--font-cinzel)] text-[10px] uppercase tracking-[0.32em] text-[#C0C0C8]">
                Chosen pieces
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-baskerville)] text-4xl text-white md:text-5xl">
                From our collection
              </h2>
            </div>
            <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
              {featuredProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  tone="dark"
                  onOpen={onOpenProduct}
                />
              ))}
            </div>
          </section>

          <section className="brand-pattern-navy border-y border-[#C0C0C8]/20 px-5 py-16 md:px-10 md:py-20">
            <figure className="mx-auto max-w-2xl rounded-sm bg-[#181049]/75 px-6 py-10 text-center backdrop-blur-[2px] sm:px-10">
              <blockquote className="font-[family-name:var(--font-baskerville)] text-2xl italic leading-relaxed text-white/85 md:text-3xl">
                “{sampleTestimonials[0].quote}”
              </blockquote>
              <figcaption className="mt-5 text-[10px] uppercase tracking-[0.2em] text-white/45">
                {sampleTestimonials[0].name} · <SampleBadge />
              </figcaption>
            </figure>
          </section>
        </>
      )}

      {page === "shop" && (
        <section className="px-5 pb-16 pt-8 md:px-10 md:pb-20 md:pt-10">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <Breadcrumbs
                items={crumbs}
                tone="silver"
                className="[&_ol]:justify-center"
              />
              <p className="text-[10px] uppercase tracking-[0.32em] text-[#C0C0C8]">
                Catalogue
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-baskerville)] text-3xl text-white md:text-5xl">
                Our collection
              </h1>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-10 md:grid-cols-3 md:gap-x-6 md:gap-y-10">
              {products.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  tone="dark"
                  layout="compact"
                  onOpen={onOpenProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {page === "product" && (
        <section className="flex h-[calc(100svh-4.5rem)] flex-col overflow-hidden px-4 pb-3 pt-3 sm:h-[calc(100svh-5rem)] sm:px-6 md:px-8 md:pb-4 md:pt-4">
          <div className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col">
            <Breadcrumbs items={crumbs} tone="silver" />
            <div className="mt-2 grid min-h-0 flex-1 gap-4 overflow-y-auto md:grid-cols-2 md:items-stretch md:gap-6 md:overflow-hidden">
              <div className="relative flex min-h-[42svh] items-center justify-center overflow-hidden border border-[#C0C0C8]/25 bg-[#120B36] md:min-h-0">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  fill
                  className="object-contain p-3 sm:p-4"
                  sizes="(max-width:768px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center py-1 md:overflow-y-auto">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C0C0C8]">
                  {activeProduct.sku}
                </p>
                <h1 className="mt-2 font-[family-name:var(--font-baskerville)] text-2xl text-white sm:text-3xl md:text-4xl">
                  {activeProduct.name}
                </h1>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/65">
                  {activeProduct.blurb}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <p className="text-xl text-[#E8C17A]">
                    {formatSamplePrice(activeProduct.samplePriceInr)}
                  </p>
                  <SampleBadge />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <WhatsAppButton
                    sku={activeProduct.sku}
                    className="!px-4 !py-2.5 !text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => onBack("shop")}
                    className="border border-white/25 px-4 py-2.5 text-xs text-white/80"
                  >
                    Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {page === "about" && (
        <section className="px-5 pb-20 pt-10 md:px-10 md:pb-24">
          <div className="mx-auto max-w-6xl">
            <Breadcrumbs items={crumbs} tone="silver" />
          </div>
          <div className="mx-auto mt-2 grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="relative min-h-[22rem] overflow-hidden sm:min-h-[28rem]">
              <Image
                src={heroImages.about}
                alt="Nithyam craft"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#C0C0C8]">
                Our story
              </p>
              <h1 className="mt-4 font-[family-name:var(--font-baskerville)] text-4xl text-white md:text-5xl">
                Nithyam
              </h1>
              <p className="mt-6 text-sm leading-8 text-white/70">
                Nithyam is Handcrafted Silver by PMJ Jewels - silver, crafted to perfection.
                We will share more of our story here soon.
              </p>
            </div>
          </div>
        </section>
      )}

      {page === "contact" && (
        <section className="flex min-h-[70svh] flex-col items-center justify-center px-5 py-20 text-center md:px-10">
          <Breadcrumbs items={crumbs} tone="silver" className="[&_ol]:justify-center" />
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C0C0C8]">
            Get in touch
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-baskerville)] text-4xl text-white md:text-5xl">
            Contact us
          </h1>
          <div className="mt-10 space-y-2 text-sm text-white/75">
            <p>{brand.placeholders.email}</p>
            <p>WhatsApp {brand.placeholders.whatsappDisplay} (sample number)</p>
            <p>{brand.placeholders.city}</p>
          </div>
          <WhatsAppButton className="mt-10" />
        </section>
      )}

      {page === "silver" && (
        <SilverRatesView
          tone="dark"
          crumbs={crumbs}
          onBack={() => onBack("home")}
        />
      )}

      {page !== "product" ? (
        <footer className="border-t border-[#C0C0C8]/15 px-5 py-10 text-center md:px-10">
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">
            {brand.parentLine}
          </p>
        </footer>
      ) : null}
    </div>
  );
}
