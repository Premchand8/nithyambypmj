"use client";

import Image from "next/image";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { formatSamplePrice } from "@/lib/products";
import type { Product } from "@/lib/types";

type Props = {
  open: boolean;
  onClose: () => void;
  products: Product[];
  onOpenProduct: (product: Product) => void;
};

const SUGGESTIONS = ["Jhoola", "Idol", "Gift", "Lamp", "Trinity"];

function matches(product: Product, q: string) {
  const hay = `${product.name} ${product.sku} ${product.blurb}`.toLowerCase();
  return q.split(/\s+/).filter(Boolean).every((part) => hay.includes(part));
}

/** Full-screen modern search - sparse, focused, catalogue results */
export function SearchModal({
  open,
  onClose,
  products,
  onOpenProduct,
}: Props) {
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const t = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return [];
    return products.filter((p) => matches(p, q)).slice(0, 8);
  }, [products, q]);

  const featured = useMemo(() => products.slice(0, 4), [products]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col bg-[#FAF8F7]/97 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className="shell flex max-w-3xl items-center justify-between pt-5 sm:pt-8">
        <p
          id={titleId}
          className="font-[family-name:var(--font-cinzel)] text-[10px] uppercase tracking-[0.28em] text-[#302850]"
        >
          Search
        </p>
        <button
          type="button"
          aria-label="Close search"
          onClick={onClose}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#181049] transition hover:bg-[rgba(24,16,73,0.06)]"
        >
          <X className="h-5 w-5" strokeWidth={1.4} />
        </button>
      </div>

      <div className="shell max-w-3xl flex-1 pb-10 pt-8 sm:pt-12">
        <label className="group flex items-end gap-3 border-b border-[#181049]/25 pb-3 transition focus-within:border-[#181049]">
          <Search
            className="mb-1 h-5 w-5 shrink-0 text-[#9A9AA3] group-focus-within:text-[#181049]"
            strokeWidth={1.4}
          />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What are you looking for?"
            className="w-full bg-transparent font-[family-name:var(--font-baskerville)] text-2xl text-[#181049] outline-none placeholder:text-[#C0C0C8] sm:text-3xl md:text-4xl"
            aria-label="Search products"
            autoComplete="off"
          />
        </label>

        {!q ? (
          <div className="mt-10 space-y-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A9AA3]">
                Try searching
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setQuery(s);
                      inputRef.current?.focus();
                    }}
                    className="border border-[#E0DCD9] px-4 py-2 text-xs tracking-wide text-[#5A5A63] transition hover:border-[#181049] hover:text-[#181049]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A9AA3]">
                Featured
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
                {featured.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenProduct(product);
                        onClose();
                      }}
                      className="group w-full text-left"
                    >
                      <div className="relative aspect-square overflow-hidden bg-[#EDEAE8]">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          className="object-cover transition duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width:640px) 42vw, 160px"
                        />
                      </div>
                      <p className="mt-2 line-clamp-2 font-[family-name:var(--font-baskerville)] text-sm text-[#181049]">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs tabular-nums text-[#6B6B73]">
                        {formatSamplePrice(product.samplePriceInr)}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="mt-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A9AA3]">
              {results.length} result{results.length === 1 ? "" : "s"}
            </p>
            {results.length === 0 ? (
              <p className="mt-10 font-[family-name:var(--font-baskerville)] text-xl text-[#6B6B73]">
                Nothing matched “{query.trim()}”.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#E8E4E2]">
                {results.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenProduct(product);
                        onClose();
                      }}
                      className="group flex w-full items-center gap-4 py-4 text-left transition hover:opacity-90"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-[#EDEAE8] sm:h-20 sm:w-20">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-[family-name:var(--font-baskerville)] text-lg text-[#181049]">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                          {product.sku}
                        </p>
                        <p className="mt-1 text-sm tabular-nums text-[#5A5A63]">
                          {formatSamplePrice(product.samplePriceInr)}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#C0C0C8] transition group-hover:text-[#181049]"
                        strokeWidth={1.4}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
