"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sampleTestimonials } from "@/lib/products";
import { SampleBadge } from "@/components/shared/SampleBadge";
import { Reveal } from "@/components/shared/Reveal";

const AUTO_MS = 4500;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < rating
              ? "fill-[#C4A35A] text-[#C4A35A]"
              : "fill-transparent text-[#D0D0D6]"
          }`}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

function initials(name: string) {
  return name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

const AVATAR_TONES = [
  "bg-[#E8E2F4] text-[#181049]",
  "bg-[#E4EEE8] text-[#1F3D32]",
  "bg-[#F3E8E4] text-[#5C2E24]",
  "bg-[#E8EEF4] text-[#1C3A5F]",
  "bg-[#F0EAE2] text-[#4A3B28]",
];

/** Auto-advancing smooth review carousel */
export function TestimonialsB() {
  const items = sampleTestimonials;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [cardW, setCardW] = useState(340);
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
      { threshold: 0.25 },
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
        setCardW(Math.min(w * 0.84, 300));
        setGap(14);
      } else if (w < 1024) {
        setCardW(Math.min(w * 0.48, 380));
        setGap(18);
      } else {
        setCardW(Math.min(w * 0.3, 400));
        setGap(24);
      }
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (paused || !inView || dragging) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
      setDrag(0);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, inView, dragging, index, items.length]);

  function go(next: number) {
    setIndex((next + items.length) % items.length);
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
    const threshold = cardW * 0.16;
    if (dx < -threshold) go(index + 1);
    else if (dx > threshold) go(index - 1);
    else setDrag(0);
  }

  const offset =
    (viewportW || cardW) / 2 - cardW / 2 - index * (cardW + gap) + drag;

  const avg =
    items.reduce((sum, t) => sum + (t.rating ?? 5), 0) /
    Math.max(items.length, 1);

  return (
    <Reveal className="relative overflow-hidden bg-[#F7F5F2]">
      <div
        ref={sectionRef}
        className="relative pt-[var(--space-section)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          if (!dragging) setPaused(false);
        }}
      >
        <div className="shell text-center">
          <p className="font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.28em] text-[#302850]">
            Reviews
          </p>
          <h2 className="mx-auto mt-3 max-w-xl font-[family-name:var(--font-baskerville)] text-[length:var(--type-title)] leading-snug text-[#181049]">
            Loved in homes across India.
          </h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Stars rating={5} />
            <p className="text-sm tabular-nums text-[#5A5A63]">
              {avg.toFixed(1)} average
              <span className="mx-2 text-[#D0D0D6]">·</span>
              {items.length} sample reviews
            </p>
            <SampleBadge />
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden border-y border-[#E4DFD8] py-3">
          <div className="anim-marquee flex w-max gap-10 whitespace-nowrap px-6 text-[11px] uppercase tracking-[0.22em] text-[#6B6B73]">
            {[...items, ...items].map((t, i) => (
              <span
                key={`${t.name}-m-${i}`}
                className="inline-flex items-center gap-10"
              >
                <span className="text-[#C4A35A]">★</span>
                {t.product} - {t.place}
                <span className="text-[#D0D0D6]">/</span>
              </span>
            ))}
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
              transform: `translate3d(${offset}px, 0, 0)`,
              transition: dragging ? "none" : `transform 1s ${EASE}`,
            }}
          >
            {items.map((t, i) => {
              const on = i === index;
              const dist = Math.abs(i - index);
              return (
                <article
                  key={`${t.name}-${i}`}
                  className="relative flex shrink-0 flex-col bg-white p-5 ring-1 ring-[#E8E4E2] md:p-6"
                  style={{
                    width: cardW,
                    transform: on
                      ? "scale(1)"
                      : dist === 1
                        ? "scale(0.96)"
                        : "scale(0.92)",
                    opacity: on ? 1 : dist === 1 ? 0.78 : 0.5,
                    transition: dragging
                      ? "none"
                      : `transform 1s ${EASE}, opacity 1s ${EASE}`,
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <Stars rating={t.rating ?? 5} />
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                      Verified sample
                    </p>
                  </div>

                  <blockquote className="mt-5 flex-1 font-[family-name:var(--font-baskerville)] text-[1.2rem] leading-snug text-[#181049] sm:text-[1.3rem]">
                    “{t.quote}”
                  </blockquote>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#F0ECE8] pt-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-cinzel)] text-[11px] tracking-wider ${AVATAR_TONES[i % AVATAR_TONES.length]}`}
                      aria-hidden
                    >
                      {initials(t.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#181049]">
                        {t.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6B6B73]">
                        {t.place}
                        <span className="mx-1.5 text-[#D0D0D6]">·</span>
                        {t.product}
                      </p>
                    </div>
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-[#F3F1F2] ring-1 ring-[#E8E4E2]">
                      <Image
                        src={t.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                  </div>

                  {on && inView && !paused && !dragging ? (
                    <span
                      key={`bar-${i}-${index}`}
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#181049]/80"
                      style={{
                        animation: `progressGrow ${AUTO_MS}ms linear forwards`,
                      }}
                      aria-hidden
                    />
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>

        <div className="shell mt-6 flex items-center justify-between pb-[var(--space-section)]">
          <div className="flex items-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className="h-1 rounded-full bg-[#181049] transition-all duration-500"
                style={{
                  width: i === index ? 32 : 6,
                  opacity: i === index ? 1 : 0.22,
                }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => go(index - 1)}
              className="anim-cta flex h-10 w-10 items-center justify-center rounded-full border border-[#E0DCD9] bg-white text-[#181049]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.4} />
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => go(index + 1)}
              className="anim-cta flex h-10 w-10 items-center justify-center rounded-full border border-[#E0DCD9] bg-white text-[#181049]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
