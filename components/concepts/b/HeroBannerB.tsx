"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PreviewPage } from "@/lib/types";

type Banner = {
  id: string;
  eyebrow: string;
  titleLines: [string, string];
  copy: string;
  copyShort: string;
  cta: string;
  ctaPage: PreviewPage;
  mobileImage: string;
  desktopImage: string;
  objectPositionMobile: string;
  objectPositionDesktop: string;
};

const BANNERS: Banner[] = [
  {
    id: "craft",
    eyebrow: "Introducing",
    titleLines: ["Silver,", "crafted to perfection."],
    copy: "Handcrafted Silver by PMJ Jewels - shown simply, finished with grace.",
    copyShort: "Handcrafted silver by PMJ Jewels.",
    cta: "Shop the collection",
    ctaPage: "shop",
    mobileImage: "/references/heroes/mobile/mobile-silver-bracelets.jpg",
    desktopImage: "/references/heroes/desktop/desktop-craft-silver.jpg",
    objectPositionMobile: "center 30%",
    objectPositionDesktop: "72% 48%",
  },
  {
    id: "divine",
    eyebrow: "Devotion in silver",
    titleLines: ["Pieces for", "the sacred home."],
    copy: "Idols and ritual forms, quietly detailed for everyday reverence.",
    copyShort: "Idols crafted for everyday reverence.",
    cta: "Explore divine",
    ctaPage: "shop",
    mobileImage: "/references/heroes/mobile/mobile-banner-2.jpg",
    desktopImage: "/references/heroes/desktop/desktop-divine-silver.jpg",
    objectPositionMobile: "28% 38%",
    objectPositionDesktop: "58% 32%",
  },
  {
    id: "heirloom",
    eyebrow: "Heirloom swing",
    titleLines: ["Jhoola stories,", "finely made."],
    copy: "Ornate arches and oxidised craft - silver that feels like lineage.",
    copyShort: "Ornate silver with heirloom detailing.",
    cta: "View favourites",
    ctaPage: "shop",
    mobileImage: "/references/heroes/mobile/mobile-silver-rings.jpg",
    desktopImage: "/references/heroes/desktop/desktop-jhoola-silver.jpg",
    objectPositionMobile: "center 36%",
    objectPositionDesktop: "55% 38%",
  },
  {
    id: "gifting",
    eyebrow: "Thoughtful gifting",
    titleLines: ["Silver meant", "to be given."],
    copy: "Gift-ready sets for festivals and milestones - wrapped in quiet luxury.",
    copyShort: "Gift-ready silver for every milestone.",
    cta: "Shop gifts",
    ctaPage: "shop",
    mobileImage: "/references/heroes/mobile/mobile-banner-1.jpg",
    desktopImage: "/references/heroes/desktop/desktop-gift-silver.jpg",
    objectPositionMobile: "center 46%",
    objectPositionDesktop: "52% 42%",
  },
];

const INTERVAL_MS = 5500;

type Props = {
  onNavigate: (page: PreviewPage) => void;
};

/** Hero banners - one mobile composition; classic white split on desktop */
export function HeroBannerB({ onNavigate }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % BANNERS.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, index]);

  function go(next: number) {
    setIndex((next + BANNERS.length) % BANNERS.length);
  }

  function onTouchStart(e: React.TouchEvent) {
    touchX.current = e.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchX.current == null) return;
    const dx =
      (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 48) return;
    if (dx < 0) go(index + 1);
    else go(index - 1);
  }

  return (
    <section
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#FAF8F7]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
      aria-label="Nithyam hero banners"
    >
      {/* --- Mobile: single full-bleed banner (image + soft white story) --- */}
      <div className="relative h-[100svh] min-h-[100svh] md:hidden supports-[height:100dvh]:h-[100dvh] supports-[height:100dvh]:min-h-[100dvh]">
        {BANNERS.map((banner, i) => {
          const active = i === index;
          return (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={!active}
            >
              <Image
                src={banner.mobileImage}
                alt=""
                fill
                priority={i === 0}
                className={`object-cover transition-transform duration-[5500ms] ease-out ${
                  active ? "scale-[1.05]" : "scale-100"
                }`}
                style={{ objectPosition: banner.objectPositionMobile }}
                sizes="100vw"
              />
            </div>
          );
        })}

        {/* Soft header veil + lighter story wash so portrait jewelry stays visible */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF8F7]/90 via-[#FAF8F7]/15 to-transparent h-[28%]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#FAF8F7] via-[#FAF8F7]/78 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col px-5 pb-7 pt-8">
          {BANNERS.map((banner, i) => {
            const active = i === index;
            return (
              <div
                key={banner.id}
                className={`w-full max-w-sm transition-all duration-500 ${
                  active
                    ? "relative anim-hero-copy opacity-100"
                    : "pointer-events-none absolute opacity-0"
                }`}
                aria-hidden={!active}
              >
                <p className="font-[family-name:var(--font-cinzel)] text-[10px] uppercase tracking-[0.3em] text-[#302850]">
                  {banner.eyebrow}
                </p>
                <h1 className="mt-2.5 font-[family-name:var(--font-baskerville)] text-[1.9rem] leading-[1.1] tracking-tight text-[#181049]">
                  {banner.titleLines[0]}
                  <br />
                  {banner.titleLines[1]}
                </h1>
                <p className="mt-2.5 max-w-[17rem] text-sm leading-5 text-[#5A5A63]">
                  {banner.copyShort}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(banner.ctaPage)}
                  className="anim-cta mt-5 bg-[#181049] px-6 py-3 font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.16em] text-white"
                >
                  {banner.cta}
                </button>
              </div>
            );
          })}

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {BANNERS.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  aria-label={`Show banner ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className={`h-1 rounded-full transition-all duration-400 ${
                    i === index
                      ? "w-7 bg-[#181049]"
                      : "w-1.5 bg-[#181049]/25"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous banner"
                onClick={() => go(index - 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E0DCD9] bg-white/90 text-[#181049] shadow-sm"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                aria-label="Next banner"
                onClick={() => go(index + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E0DCD9] bg-white/90 text-[#181049] shadow-sm"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- Desktop+: classic white left + image right --- */}
      <div className="relative hidden h-[100svh] min-h-[100svh] md:block supports-[height:100dvh]:h-[100dvh] supports-[height:100dvh]:min-h-[100dvh]">
        {BANNERS.map((banner, i) => {
          const active = i === index;
          return (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={!active}
            >
              <div className="absolute inset-0 bg-[#FAF8F7]" />
              <div className="absolute inset-y-0 right-0 w-[62%] overflow-hidden lg:w-[58%] xl:w-[55%] 2xl:w-[52%]">
                <Image
                  src={banner.desktopImage}
                  alt=""
                  fill
                  priority={i === 0}
                  className={`object-cover transition-transform duration-[5500ms] ease-out ${
                    active ? "scale-[1.04]" : "scale-100"
                  }`}
                  style={{ objectPosition: banner.objectPositionDesktop }}
                  sizes="(max-width:1920px) 58vw, (max-width:2560px) 52vw, 48vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F7] via-[#FAF8F7]/90 to-transparent lg:w-[58%] xl:w-[55%]" />
            </div>
          );
        })}

        <div className="shell relative z-10 flex h-full flex-col justify-center pb-16 pt-24">
          {BANNERS.map((banner, i) => {
            const active = i === index;
            return (
              <div
                key={banner.id}
                className={`absolute inset-x-0 top-24 bottom-16 flex max-w-lg flex-col justify-center lg:max-w-xl ${
                  active
                    ? "pointer-events-auto anim-hero-copy"
                    : "pointer-events-none opacity-0"
                }`}
                aria-hidden={!active}
              >
                <p className="mb-3 font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.32em] text-[#302850]">
                  {banner.eyebrow}
                </p>
                <h1 className="font-[family-name:var(--font-baskerville)] text-[length:var(--type-display)] leading-[1.06] tracking-tight text-[#181049]">
                  {banner.titleLines[0]}
                  <br />
                  {banner.titleLines[1]}
                </h1>
                <p className="mt-5 max-w-sm text-[length:var(--type-body)] leading-relaxed text-[#5A5A63]">
                  {banner.copy}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(banner.ctaPage)}
                  className="anim-cta mt-8 w-fit bg-[#181049] px-8 py-3.5 font-[family-name:var(--font-cinzel)] text-xs uppercase tracking-[0.16em] text-white hover:bg-[#120B36]"
                >
                  {banner.cta}
                </button>
              </div>
            );
          })}
        </div>

        <div className="shell absolute inset-x-0 bottom-0 z-20 flex items-center justify-between pb-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {BANNERS.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  aria-label={`Show banner ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === index
                      ? "w-9 bg-[#181049]"
                      : "w-2 bg-[#D0D0D6] hover:bg-[#A8A8B0]"
                  }`}
                />
              ))}
            </div>
            <p className="text-[10px] tabular-nums tracking-[0.18em] text-[#9A9AA3]">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(BANNERS.length).padStart(2, "0")}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous banner"
              onClick={() => go(index - 1)}
              className="anim-cta flex h-10 w-10 items-center justify-center rounded-full border border-[#E0DCD9] bg-white/90 text-[#181049]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.4} />
            </button>
            <button
              type="button"
              aria-label="Next banner"
              onClick={() => go(index + 1)}
              className="anim-cta flex h-10 w-10 items-center justify-center rounded-full border border-[#E0DCD9] bg-white/90 text-[#181049]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
