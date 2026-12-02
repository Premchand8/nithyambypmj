"use client";

import Image from "next/image";
import { brand } from "@/lib/brand";
import { whatsappEnquiryUrl } from "@/lib/products";
import type { PreviewPage } from "@/lib/types";

type Props = {
  onNavigate: (page: PreviewPage) => void;
};

const shopLinks = [
  { label: "All collections", page: "shop" as const },
  { label: "Divine", page: "shop" as const },
  { label: "Pooja", page: "shop" as const },
  { label: "Gifting", page: "shop" as const },
  { label: "Wedding", page: "shop" as const },
];

const companyLinks = [
  { label: "Our story", page: "about" as const },
  { label: "Contact", page: "contact" as const },
  { label: "Silver rate", page: "silver" as const },
];

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M14 8h2.5V5.5H14c-1.9 0-3.5 1.6-3.5 3.5v1.5H8.5V13H10.5v6h3v-6H16l.5-2.5H13.5V9c0-.6.4-1 1-1Z" />
    </svg>
  );
}

/** Compact classic Western footer */
export function SiteFooterB({ onNavigate }: Props) {
  return (
    <footer className="relative z-10 mt-auto border-t border-[#E8E4E2] bg-[#FAF8F7]">
      <div className="shell grid gap-8 py-9 sm:gap-10 sm:py-10 md:grid-cols-[1.2fr_1fr_1fr_1.1fr] md:items-start md:gap-8 md:py-11 lg:gap-12">
        <div>
          <Image
            src={brand.logos.indigo}
            alt="Nithyam"
            width={260}
            height={78}
            className="h-12 w-auto object-contain sm:h-14"
          />
          <p className="mt-3 max-w-[16rem] font-[family-name:var(--font-baskerville)] text-lg leading-snug text-[#181049]">
            {brand.tagline}
          </p>
          <p className="mt-1.5 text-xs leading-5 text-[#6B6B73]">
            {brand.parentLine}
          </p>
        </div>

        <div>
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] uppercase tracking-[0.2em] text-[#302850]">
            Shop
          </p>
          <ul className="mt-3 space-y-2">
            {shopLinks.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.page)}
                  className="text-sm text-[#5A5A63] transition hover:text-[#181049]"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] uppercase tracking-[0.2em] text-[#302850]">
            Company
          </p>
          <ul className="mt-3 space-y-2">
            {companyLinks.map((link) => (
              <li key={link.page}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.page)}
                  className="text-sm text-[#5A5A63] transition hover:text-[#181049]"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] uppercase tracking-[0.2em] text-[#302850]">
            Contact
          </p>
          <a
            href="tel:+919063235406"
            className="mt-3 block font-[family-name:var(--font-baskerville)] text-lg leading-snug text-[#181049] transition hover:opacity-70"
          >
            {brand.placeholders.phone}
          </a>
          <a
            href={`mailto:${brand.placeholders.email}`}
            className="mt-2 block text-sm text-[#5A5A63] transition hover:text-[#181049]"
          >
            {brand.placeholders.email}
          </a>
          <p className="mt-1.5 text-sm text-[#5A5A63]">
            {brand.placeholders.city}
          </p>
          <a
            href={whatsappEnquiryUrl()}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-[11px] uppercase tracking-[0.14em] text-[#181049] underline underline-offset-6 transition hover:opacity-70"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-[#E8E4E2] bg-white">
        <div className="shell flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/nithyambypmjjewels/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-[#181049] transition hover:opacity-60"
            >
              <InstagramGlyph className="h-4 w-4" />
            </a>
            <a
              href="https://www.facebook.com/nithyambypmjjewels/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-[#181049] transition hover:opacity-60"
            >
              <FacebookGlyph className="h-4 w-4" />
            </a>
            <p className="text-[11px] text-[#9A9AA3]">
              © {new Date().getFullYear()} {brand.name}
            </p>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-[#9A9AA3]">
            <button
              type="button"
              onClick={() => onNavigate("about")}
              className="transition hover:text-[#181049]"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onNavigate("about")}
              className="transition hover:text-[#181049]"
            >
              Terms
            </button>
            <span>{brand.shortParent}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
