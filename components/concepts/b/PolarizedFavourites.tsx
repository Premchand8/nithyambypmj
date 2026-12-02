"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { getProductAngles } from "@/lib/productMedia";
import { formatSamplePrice } from "@/lib/products";
import type { Product } from "@/lib/types";
import { SampleBadge } from "@/components/shared/SampleBadge";

type Props = {
  products: Product[];
  onOpen: (product: Product) => void;
  onViewAll: () => void;
};

function PolarizedCard({
  product,
  angles,
  onOpen,
}: {
  product: Product;
  angles: string[];
  onOpen: (product: Product) => void;
}) {
  const [slide, setSlide] = useState(0);
  const startX = useRef<number | null>(null);
  const moved = useRef(false);
  const total = angles.length;

  function prev() {
    setSlide((s) => (s - 1 + total) % total);
  }

  function next() {
    setSlide((s) => (s + 1) % total);
  }

  function onPointerDown(e: React.PointerEvent) {
    if ((e.target as HTMLElement).closest("button")) return;
    startX.current = e.clientX;
    moved.current = false;
  }

  function onPointerMove(e: React.PointerEvent) {
    if (startX.current == null) return;
    if (Math.abs(e.clientX - startX.current) > 12) moved.current = true;
  }

  function onPointerUp(e: React.PointerEvent) {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) >= 40) {
      if (dx < 0) next();
      else prev();
      return;
    }
    if (!moved.current && !(e.target as HTMLElement).closest("button")) {
      onOpen(product);
    }
  }

  return (
    <article className="anim-card flex w-[min(86vw,22rem)] shrink-0 snap-center flex-col bg-white p-2 ring-1 ring-[#E8E4E2] sm:w-auto sm:p-3">
      <div
        className="relative aspect-[4/5] touch-pan-y overflow-hidden bg-[#F3F1F2] sm:aspect-square"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          startX.current = null;
        }}
      >
        <Image
          key={angles[slide]}
          src={angles[slide]}
          alt={`${product.name} - angle ${slide + 1}`}
          fill
          draggable={false}
          className="img-cover pointer-events-none select-none transition-opacity duration-300"
          sizes="(max-width:768px) 86vw, (max-width:1920px) 22vw, 18vw"
        />

        {/* Slim chevrons - minimal, no solid discs */}
        {total > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous angle"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-1.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] transition hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              aria-label="Next angle"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-1.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] transition hover:text-white"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </>
        ) : null}

        {total > 1 ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {angles.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full ${
                  i === slide ? "bg-white" : "bg-white/45"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5 px-0.5 pb-0.5 pt-3">
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="line-clamp-2 text-left font-[family-name:var(--font-baskerville)] text-base leading-snug text-[#181049] sm:text-lg"
        >
          {product.name}
        </button>
        <div className="flex items-center gap-2">
          <p className="text-sm tabular-nums text-[#5A5A63]">
            {formatSamplePrice(product.samplePriceInr)}
          </p>
          <SampleBadge />
        </div>
      </div>
    </article>
  );
}

/** Favourites strip: polarized frames, angle arrows, one card in mobile viewport */
export function PolarizedFavourites({
  products,
  onOpen,
  onViewAll,
}: Props) {
  return (
    <section className="brand-pattern-light-soft pb-[var(--space-section)] pt-14 sm:pt-16 md:pt-20">
      <div className="shell flex items-end justify-between gap-4">
        <div>
          <p className="font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.2em] text-[#302850]">
            Fresh picks
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-baskerville)] text-[length:var(--type-title)] text-[#181049]">
            Favourites for now
          </h2>
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="anim-cta shrink-0 text-xs uppercase tracking-[0.14em] text-[#181049]"
        >
          View all →
        </button>
      </div>

      <div className="mt-10 md:mt-14">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--shell-pad)] pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:shell md:grid md:grid-cols-4 md:gap-x-6 md:overflow-visible md:pb-0 lg:gap-x-8 [&::-webkit-scrollbar]:hidden">
          {products.map((p) => (
            <PolarizedCard
              key={p.id}
              product={p}
              angles={getProductAngles(p)}
              onOpen={onOpen}
            />
          ))}
        </div>
        <p className="mt-4 text-center text-[10px] uppercase tracking-[0.16em] text-[#9A9AA3] md:hidden">
          Swipe cards · one in view
        </p>
      </div>
    </section>
  );
}
