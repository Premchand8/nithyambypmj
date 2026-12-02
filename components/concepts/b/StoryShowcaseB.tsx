"use client";

import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PreviewPage } from "@/lib/types";
import { Reveal } from "@/components/shared/Reveal";

type Collection = {
  id: string;
  shopCategoryId: string;
  index: string;
  label: string;
  benefit: string;
  cta: string;
  image: string;
  objectPosition: string;
};

const COLLECTIONS: Collection[] = [
  {
    id: "divine",
    shopCategoryId: "divine",
    index: "01",
    label: "Divine",
    benefit: "Idols for the sacred home",
    cta: "Shop divine",
    image: "/references/heroes/desktop/desktop-divine-silver.jpg",
    objectPosition: "center 28%",
  },
  {
    id: "pooja",
    shopCategoryId: "pooja",
    index: "02",
    label: "Pooja",
    benefit: "Jhoolas, lamps & ritual silver",
    cta: "Shop pooja",
    image: "/references/heroes/desktop/desktop-jhoola-silver.jpg",
    objectPosition: "center 36%",
  },
  {
    id: "gifting",
    shopCategoryId: "gifting",
    index: "03",
    label: "Gifting",
    benefit: "Ready-to-give silver sets",
    cta: "Shop gifts",
    image: "/references/heroes/desktop/desktop-gift-silver.jpg",
    objectPosition: "center 42%",
  },
  {
    id: "wedding",
    shopCategoryId: "wedding",
    index: "04",
    label: "Wedding",
    benefit: "Heirloom pieces for celebrations",
    cta: "Shop wedding",
    image: "/references/heroes/desktop/desktop-craft-silver.jpg",
    objectPosition: "72% 48%",
  },
];

const AUTO_MS = 4500;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type Props = {
  onNavigate: (page: PreviewPage) => void;
  onBrowseCollection: (shopCategoryId: string) => void;
};

/** Smooth transform carousel - eased auto-swipe, drag, brand palette */
export function StoryShowcaseB({ onNavigate, onBrowseCollection }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [cardW, setCardW] = useState(360);
  const [gap, setGap] = useState(20);
  const [viewportW, setViewportW] = useState(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const startX = useRef(0);
  const startDrag = useRef(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.3 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    function measure() {
      const w = window.innerWidth;
      const vw = viewportRef.current?.clientWidth || w;
      setViewportW(vw);
      if (w < 640) {
        setCardW(Math.min(w * 0.82, 320));
        setGap(14);
      } else if (w < 1024) {
        setCardW(Math.min(w * 0.58, 440));
        setGap(20);
      } else {
        setCardW(Math.min(w * 0.42, 560));
        setGap(28);
      }
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (paused || !inView || dragging) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % COLLECTIONS.length);
      setDrag(0);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, inView, dragging, index]);

  function go(next: number) {
    setIndex((next + COLLECTIONS.length) % COLLECTIONS.length);
    setDrag(0);
  }

  function onPointerDown(e: React.PointerEvent) {
    if ((e.target as HTMLElement).closest("button")) return;
    setDragging(true);
    setPaused(true);
    startX.current = e.clientX;
    startDrag.current = drag;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragging) return;
    setDrag(startDrag.current + (e.clientX - startX.current));
  }

  function onPointerUp(e: React.PointerEvent) {
    if (!dragging) return;
    setDragging(false);
    setPaused(false);
    const dx = e.clientX - startX.current;
    const threshold = cardW * 0.18;
    if (dx < -threshold) go(index + 1);
    else if (dx > threshold) go(index - 1);
    else setDrag(0);
  }

  // Center active card in viewport
  const offset =
    (viewportW || cardW) / 2 - cardW / 2 - index * (cardW + gap) + drag;

  const current = COLLECTIONS[index] ?? COLLECTIONS[0];

  return (
    <Reveal className="overflow-hidden bg-[#FAF8F7]">
      <div
        ref={sectionRef}
        className="brand-pattern-light-soft pb-[var(--space-section)] pt-14 sm:pt-16 md:pt-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          if (!dragging) setPaused(false);
        }}
      >
        <div className="shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-lg">
              <p className="font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.22em] text-[#302850]">
                Shop by collection
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-baskerville)] text-[length:var(--type-title)] leading-snug text-[#181049]">
                What are you looking for?
              </h2>
              <p className="mt-3 text-[length:var(--type-body)] leading-7 text-[#5A5A63]">
                Watch the cards glide - swipe, use arrows, or tap Shop.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <p className="text-[10px] tabular-nums tracking-[0.18em] text-[#9A9AA3]">
                {current.index} / 0{COLLECTIONS.length}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous collection"
                  onClick={() => go(index - 1)}
                  className="anim-cta flex h-10 w-10 items-center justify-center rounded-full border border-[#E0DCD9] bg-white text-[#181049]"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  aria-label="Next collection"
                  onClick={() => go(index + 1)}
                  className="anim-cta flex h-10 w-10 items-center justify-center rounded-full border border-[#E0DCD9] bg-white text-[#181049]"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.4} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={viewportRef}
          className="relative mt-10 touch-pan-y overflow-hidden md:mt-12"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div
            className="flex will-change-transform"
            style={{
              gap,
              paddingLeft: "var(--shell-pad)",
              paddingRight: "var(--shell-pad)",
              transform: `translate3d(${offset}px, 0, 0)`,
              transition: dragging
                ? "none"
                : `transform 1s ${EASE}`,
            }}
          >
            {COLLECTIONS.map((c, i) => {
              const on = i === index;
              const dist = Math.abs(i - index);
              return (
                <article
                  key={c.id}
                  className="relative shrink-0 overflow-hidden bg-[#F3F1F2]"
                  style={{
                    width: cardW,
                    transform: on ? "scale(1)" : dist === 1 ? "scale(0.94)" : "scale(0.9)",
                    opacity: on ? 1 : dist === 1 ? 0.72 : 0.45,
                    boxShadow: on
                      ? "0 22px 48px rgba(24, 16, 73, 0.14)"
                      : "0 0 0 transparent",
                    transition: dragging
                      ? "none"
                      : `transform 1s ${EASE}, opacity 1s ${EASE}, box-shadow 1s ${EASE}`,
                  }}
                >
                  <div className="relative aspect-[4/5] sm:aspect-[5/4] md:aspect-[16/11]">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      draggable={false}
                      className="pointer-events-none object-cover select-none"
                      style={{
                        objectPosition: c.objectPosition,
                        transform: on ? "scale(1.05)" : "scale(1)",
                        transition: dragging
                          ? "none"
                          : `transform ${AUTO_MS}ms ease-out`,
                      }}
                      sizes="(max-width:768px) 82vw, 560px"
                      priority={i === 0}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181049]/90 via-[#181049]/25 to-transparent" />

                    <div
                      className="absolute inset-x-0 bottom-0 p-5 sm:p-7"
                      style={{
                        opacity: on ? 1 : 0.55,
                        transform: on ? "translateY(0)" : "translateY(8px)",
                        transition: `opacity 0.7s ${EASE}, transform 0.7s ${EASE}`,
                      }}
                    >
                      <p className="font-[family-name:var(--font-cinzel)] text-[10px] tabular-nums tracking-[0.2em] text-white/70">
                        {c.index}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-baskerville)] text-[1.75rem] leading-none text-white sm:text-[2.1rem]">
                        {c.label}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm text-white/80">
                        {c.benefit}
                      </p>
                      <button
                        type="button"
                        onClick={() => onBrowseCollection(c.shopCategoryId)}
                        className="anim-cta mt-5 inline-flex items-center gap-2 bg-white px-5 py-3 font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.16em] text-[#181049]"
                        style={{
                          opacity: on ? 1 : 0,
                          pointerEvents: on ? "auto" : "none",
                          transform: on ? "translateY(0)" : "translateY(10px)",
                          transition: `opacity 0.55s ${EASE} 0.08s, transform 0.55s ${EASE} 0.08s`,
                        }}
                      >
                        {c.cta}
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>

                    {on && inView && !paused && !dragging ? (
                      <span
                        key={`bar-${c.id}-${index}`}
                        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-white/95"
                        style={{
                          animation: `progressGrow ${AUTO_MS}ms linear forwards`,
                        }}
                        aria-hidden
                      />
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="shell mt-8 flex flex-col items-center gap-5 md:mt-10">
          <div className="flex items-center gap-2">
            {COLLECTIONS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                aria-label={`Show ${c.label}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className="h-1 rounded-full bg-[#181049] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: i === index ? 32 : 6,
                  opacity: i === index ? 1 : 0.22,
                }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigate("about")}
            className="anim-cta text-xs uppercase tracking-[0.16em] text-[#5A5A63] underline underline-offset-8 hover:text-[#181049]"
          >
            Prefer to know the brand first? Read our story
          </button>
        </div>
      </div>
    </Reveal>
  );
}
