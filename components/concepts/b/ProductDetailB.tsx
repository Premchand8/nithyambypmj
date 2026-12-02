"use client";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  HandMetal,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  Video,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { brand } from "@/lib/brand";
import {
  DELIVERY_COPY,
  getProductAngles,
  getProductSpecs,
  PRODUCT_VIDEO_EMBED,
} from "@/lib/productMedia";
import { formatSamplePrice, whatsappEnquiryUrl } from "@/lib/products";
import type { Product } from "@/lib/types";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { SampleBadge } from "@/components/shared/SampleBadge";

type Props = {
  product: Product;
  crumbs: BreadcrumbItem[];
  onBack: () => void;
  isLoggedIn?: boolean;
  onRequireLogin?: () => void;
  onAddToCart?: (product: Product, qty: number) => void;
};

type MediaKind = "image" | "video";

/**
 * Concept B PDP - compact on mobile (one product view), fuller on md+.
 */
export function ProductDetailB({
  product,
  crumbs,
  isLoggedIn = false,
  onRequireLogin,
  onAddToCart,
}: Props) {
  const angles = useMemo(() => getProductAngles(product), [product]);
  const specs = useMemo(() => getProductSpecs(product), [product]);
  const [kind, setKind] = useState<MediaKind>("image");
  const [slide, setSlide] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const startX = useRef<number | null>(null);

  const videoCallUrl = `https://wa.me/${brand.placeholders.whatsapp}?text=${encodeURIComponent(
    `Namaste Nithyam, I would like to book a live video call for ${product.name} (${product.sku}).`,
  )}`;

  const lineTotal = product.samplePriceInr * qty;

  useEffect(() => {
    setKind("image");
    setSlide(0);
    setQty(1);
    setAdded(false);
  }, [product.id]);

  function addToCart() {
    onAddToCart?.(product, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  function startVirtual(channel: "video" | "whatsapp") {
    if (!isLoggedIn) {
      onRequireLogin?.();
      return;
    }
    if (channel === "video") {
      window.open(videoCallUrl, "_blank", "noreferrer");
      return;
    }
    window.open(whatsappEnquiryUrl(product.sku), "_blank", "noreferrer");
  }

  function prev() {
    setKind("image");
    setSlide((s) => (s - 1 + angles.length) % angles.length);
  }

  function next() {
    setKind("image");
    setSlide((s) => (s + 1) % angles.length);
  }

  function onPointerDown(e: React.PointerEvent) {
    if ((e.target as HTMLElement).closest("button")) return;
    startX.current = e.clientX;
  }

  function onPointerUp(e: React.PointerEvent) {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) next();
    else prev();
  }

  return (
    <section className="w-full bg-[#FAF8F7] pb-24 pt-3 md:pb-[var(--space-section)] md:pt-6">
      <div className="shell">
        <Breadcrumbs
          items={crumbs}
          tone="light"
          showMobileBack
          className="mt-1"
        />

        <div className="mt-3 grid items-start gap-4 sm:mt-5 sm:gap-8 md:mt-6 md:grid-cols-2 md:gap-10 lg:gap-14">
          {/* Gallery - product first on mobile */}
          <div className="mx-auto w-full min-w-0 md:mx-0 md:max-w-none">
            <div className="bg-white p-1.5 ring-1 ring-[#E8E4E2] sm:p-4">
              <div
                className="relative aspect-square w-full touch-pan-y overflow-hidden bg-[#F3F1F2]"
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => {
                  startX.current = null;
                }}
              >
                {kind === "video" ? (
                  <iframe
                    title={`${product.name} video`}
                    src={PRODUCT_VIDEO_EMBED}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <Image
                      key={angles[slide]}
                      src={angles[slide]}
                      alt={`${product.name} - view ${slide + 1}`}
                      fill
                      priority
                      draggable={false}
                      className="img-cover"
                      sizes="(max-width:768px) 96vw, (max-width:1920px) 40vw, 36vw"
                    />
                    {angles.length > 1 ? (
                      <>
                        <button
                          type="button"
                          aria-label="Previous angle"
                          onClick={prev}
                          className="absolute left-1.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-[#181049]/80 sm:left-2 sm:h-9 sm:w-9"
                        >
                          <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
                        </button>
                        <button
                          type="button"
                          aria-label="Next angle"
                          onClick={next}
                          className="absolute right-1.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-[#181049]/80 sm:right-2 sm:h-9 sm:w-9"
                        >
                          <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
                        </button>
                        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center gap-1 sm:bottom-3 sm:gap-1.5">
                          {angles.map((_, i) => (
                            <span
                              key={i}
                              className={`h-1 w-1 rounded-full sm:h-1.5 sm:w-1.5 ${
                                i === slide ? "bg-[#181049]" : "bg-white/70"
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    ) : null}
                  </>
                )}
              </div>

              {/* Caption only on tablet+ - avoid duplicate name on mobile */}
              <div className="hidden px-1 pb-4 pt-4 sm:block">
                <p className="font-[family-name:var(--font-baskerville)] text-lg leading-snug text-[#181049]">
                  {product.name}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                  {kind === "video"
                    ? "Product video"
                    : `View ${slide + 1} of ${angles.length} · swipe or use arrows`}
                </p>
              </div>
            </div>

            <div className="mt-2 flex gap-1.5 overflow-x-auto pb-0.5 sm:mt-4 sm:gap-2">
              {angles.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => {
                    setKind("image");
                    setSlide(i);
                  }}
                  className={`relative h-11 w-11 shrink-0 bg-white p-0.5 ring-1 sm:h-[4.5rem] sm:w-[4.5rem] sm:p-1 ${
                    kind === "image" && slide === i
                      ? "ring-[#181049]"
                      : "ring-[#E8E4E2]"
                  }`}
                >
                  <span className="relative block h-full w-full overflow-hidden bg-[#F3F1F2]">
                    <Image src={src} alt="" fill className="object-cover" sizes="72px" />
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setKind("video")}
                className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-0.5 bg-[#181049] text-white ring-1 sm:h-[4.5rem] sm:w-[4.5rem] sm:gap-1 ${
                  kind === "video" ? "ring-[#181049] ring-offset-1" : "ring-transparent"
                }`}
              >
                <Video className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.5} />
                <span className="hidden text-[9px] uppercase tracking-[0.12em] sm:inline">
                  Video
                </span>
              </button>
            </div>
          </div>

          {/* Details - dense on mobile */}
          <div className="min-w-0 md:pt-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#9A9AA3]">
                  {product.sku}
                </p>
                <h1 className="mt-1 font-[family-name:var(--font-baskerville)] text-xl leading-snug text-[#181049] sm:mt-2 sm:text-3xl md:text-4xl">
                  {product.name}
                </h1>
              </div>
              <div className="shrink-0 text-right sm:hidden">
                <p className="text-lg tabular-nums text-[#181049]">
                  {formatSamplePrice(product.samplePriceInr)}
                </p>
                <SampleBadge className="mt-1" />
              </div>
            </div>

            <p className="mt-2 line-clamp-2 text-sm leading-5 text-[#5A5A63] sm:mt-3 sm:line-clamp-none sm:leading-7">
              {product.blurb}
            </p>

            <div className="mt-3 hidden flex-wrap items-center gap-2 sm:mt-5 sm:flex">
              <p className="text-2xl tabular-nums text-[#181049]">
                {formatSamplePrice(product.samplePriceInr)}
              </p>
              <SampleBadge />
            </div>

            {/* Compact specs strip */}
            <p className="mt-3 text-[11px] leading-4 text-[#6B6B73] sm:hidden">
              {specs.purity} · {specs.size} · {specs.weightGrams}g · {DELIVERY_COPY}
            </p>

            <dl className="mt-6 hidden grid-cols-3 gap-3 border-y border-[#E8E4E2] py-5 text-sm sm:grid">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                  Purity
                </dt>
                <dd className="mt-1.5 text-[#181049]">{specs.purity}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                  Size
                </dt>
                <dd className="mt-1.5 text-[#181049]">{specs.size}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                  Weight
                </dt>
                <dd className="mt-1.5 text-[#181049]">{specs.weightGrams} g</dd>
              </div>
            </dl>

            <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                Qty
              </span>
              <div className="inline-flex items-center border border-[#E0DCD9]">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  className="px-2.5 py-2 text-[#181049] sm:px-3 sm:py-2.5"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
                <span className="min-w-8 text-center text-sm tabular-nums sm:min-w-10">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  className="px-2.5 py-2 text-[#181049] sm:px-3 sm:py-2.5"
                  onClick={() => setQty((q) => Math.min(9, q + 1))}
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
              {qty > 1 ? (
                <span className="text-xs text-[#6B6B73]">
                  Total {formatSamplePrice(lineTotal)}
                </span>
              ) : null}
            </div>

            <div className="mt-6 hidden border border-[#E8E4E2] bg-white px-4 py-4 sm:block">
              <div className="flex items-start gap-3">
                <Truck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#181049]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#9A9AA3]">
                    Estimated delivery
                  </p>
                  <p className="mt-1 text-sm text-[#181049]">{DELIVERY_COPY}</p>
                  <p className="mt-1 text-xs text-[#6B6B73]">
                    Pan-India dispatch · Handcrafted to order
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop add to cart */}
            <button
              type="button"
              onClick={addToCart}
              className="anim-cta mt-5 hidden w-full bg-[#181049] py-3.5 text-xs uppercase tracking-[0.16em] text-white hover:bg-[#120B36] sm:block"
            >
              {added
                ? "Added to cart"
                : `Add to cart · ${formatSamplePrice(lineTotal)}`}
            </button>

            {/* Mobile: compact virtual actions in one row */}
            <div className="mt-4 grid grid-cols-2 gap-2 sm:hidden">
              <button
                type="button"
                onClick={() => startVirtual("video")}
                className="inline-flex items-center justify-center gap-1.5 border border-[#E8E4E2] bg-white py-2.5 text-[10px] uppercase tracking-[0.1em] text-[#181049]"
              >
                <Video className="h-3.5 w-3.5" strokeWidth={1.4} />
                {isLoggedIn ? "Video" : "Login"}
              </button>
              <button
                type="button"
                onClick={() => startVirtual("whatsapp")}
                className="inline-flex items-center justify-center gap-1.5 border border-[#E8E4E2] bg-[#F3F1F2] py-2.5 text-[10px] uppercase tracking-[0.1em] text-[#181049]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.4} />
                WhatsApp
              </button>
            </div>

            {/* Desktop virtual shopping cards */}
            <div className="mt-8 hidden sm:block">
              <p className="font-[family-name:var(--font-baskerville)] text-lg text-[#181049]">
                Experience virtual shopping
              </p>
              <p className="mt-1 text-sm text-[#6B6B73]">
                Talk to our team before you decide.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col border border-[#E8E4E2] bg-white p-5">
                  <Video className="h-5 w-5 text-[#181049]" strokeWidth={1.5} />
                  <p className="mt-3 text-sm font-medium text-[#181049]">
                    Video call us
                  </p>
                  <p className="mt-1 flex-1 text-sm leading-5 text-[#6B6B73]">
                    Live look at the piece with our specialist
                  </p>
                  <button
                    type="button"
                    onClick={() => startVirtual("video")}
                    className="mt-4 w-full bg-[#181049] py-2.5 text-xs uppercase tracking-[0.12em] text-white hover:bg-[#120B36]"
                  >
                    {isLoggedIn ? "Book video call" : "Login to book"}
                  </button>
                </div>
                <div className="flex flex-col border border-[#E8E4E2] bg-[#F3F1F2] p-5">
                  <MessageCircle
                    className="h-5 w-5 text-[#302850]"
                    strokeWidth={1.5}
                  />
                  <p className="mt-3 text-sm font-medium text-[#181049]">
                    WhatsApp
                  </p>
                  <p className="mt-1 flex-1 text-sm leading-5 text-[#6B6B73]">
                    Chat for sizing, purity, and gifting help
                  </p>
                  <button
                    type="button"
                    onClick={() => startVirtual("whatsapp")}
                    className="mt-4 w-full border border-[#181049] bg-white py-2.5 text-xs uppercase tracking-[0.12em] text-[#181049] hover:bg-[#181049] hover:text-white"
                  >
                    {isLoggedIn ? "Chat with us" : "Login to chat"}
                  </button>
                </div>
              </div>
            </div>

            <ul className="mt-5 grid grid-cols-4 gap-2 border-t border-[#E8E4E2] pt-4 sm:mt-10 sm:gap-4 sm:pt-6">
              {[
                { icon: HandMetal, label: "Handcrafted" },
                { icon: MapPin, label: "India" },
                { icon: ShieldCheck, label: "Purity" },
                { icon: Truck, label: "7-10 days" },
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-center gap-1 text-center text-[9px] uppercase tracking-[0.1em] text-[#6B6B73] sm:gap-2 sm:text-[10px]"
                >
                  <Icon className="h-3.5 w-3.5 text-[#181049] sm:h-4 sm:w-4" strokeWidth={1.25} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Sticky mobile CTA - keeps product action in one view */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8E4E2] bg-[#FAF8F7]/95 px-4 py-3 backdrop-blur-md sm:hidden">
        <button
          type="button"
          onClick={addToCart}
          className="w-full bg-[#181049] py-3.5 text-xs uppercase tracking-[0.14em] text-white"
        >
          {added
            ? "Added to cart"
            : `Add to cart · ${formatSamplePrice(lineTotal)}`}
        </button>
      </div>
    </section>
  );
}
