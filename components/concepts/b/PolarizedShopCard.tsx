"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { useRef, useState } from "react";
import { SampleBadge } from "@/components/shared/SampleBadge";
import { getProductAngles, getProductSpecs } from "@/lib/productMedia";
import { formatSamplePrice } from "@/lib/products";
import type { Product } from "@/lib/types";

type Props = {
  product: Product;
  onOpen: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  priority?: boolean;
};

/** Dense polarized PLP card - no stretch / empty footer space */
export function PolarizedShopCard({
  product,
  onOpen,
  onAddToCart,
  priority = false,
}: Props) {
  const angles = getProductAngles(product);
  const specs = getProductSpecs(product);
  const [slide, setSlide] = useState(0);
  const [added, setAdded] = useState(false);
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

  function handleAdd(e: React.MouseEvent) {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <article className="anim-card flex flex-col bg-white p-1.5 ring-1 ring-[#E8E4E2] sm:p-2.5">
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
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          draggable={false}
          className="img-cover pointer-events-none select-none"
          sizes="(max-width:639px) 46vw, (max-width:1023px) 30vw, (max-width:1919px) 22vw, 18vw"
        />

        {total > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous angle"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-0 top-1/2 z-10 flex h-7 w-6 -translate-y-1/2 items-center justify-center text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] sm:left-1 sm:w-8"
            >
              <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              aria-label="Next angle"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-0 top-1/2 z-10 flex h-7 w-6 -translate-y-1/2 items-center justify-center text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] sm:right-1 sm:w-8"
            >
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.25} />
            </button>
            <div className="pointer-events-none absolute inset-x-0 bottom-1.5 flex justify-center gap-1">
              {angles.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 w-1 rounded-full ${
                    i === slide ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>

      <div className="flex flex-col gap-1 px-0.5 pb-0.5 pt-2">
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="line-clamp-2 text-left font-[family-name:var(--font-baskerville)] text-[13px] leading-tight text-[#181049] sm:text-base"
        >
          {product.name}
        </button>
        <p className="truncate text-[9px] uppercase tracking-[0.12em] text-[#9A9AA3]">
          {product.sku} · {specs.purity} · {specs.weightGrams}g
        </p>
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <p className="text-[13px] tabular-nums text-[#181049] sm:text-sm">
            {formatSamplePrice(product.samplePriceInr)}
          </p>
          <SampleBadge />
        </div>
        <div className="flex gap-1.5 pt-1.5">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex flex-1 items-center justify-center gap-1 bg-[#181049] py-2 text-[9px] uppercase tracking-[0.1em] text-white sm:text-[10px]"
          >
            <ShoppingBag className="h-3 w-3" strokeWidth={1.5} />
            {added ? "Added" : "Add"}
          </button>
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="shrink-0 px-2 py-2 text-[9px] uppercase tracking-[0.1em] text-[#181049] ring-1 ring-[#E0DCD9] sm:text-[10px]"
          >
            View
          </button>
        </div>
      </div>
    </article>
  );
}
