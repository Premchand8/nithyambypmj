"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PreviewPage } from "@/lib/types";

export type BreadcrumbItem = {
  label: string;
  /** Logical path for SEO JSON-LD (e.g. /shop) */
  path?: string;
  /** Omit onClick on the current (last) crumb */
  onClick?: () => void;
};

type CrumbLabels = {
  shop: string;
  about: string;
  contact: string;
};

/** Home › Shop › Product (and About / Contact / Silver) - no crumbs on home */
export function buildPageCrumbs(options: {
  page: PreviewPage;
  labels: CrumbLabels;
  productName?: string;
  productSku?: string;
  onNavigate: (page: PreviewPage) => void;
}): BreadcrumbItem[] {
  const { page, labels, productName, productSku, onNavigate } = options;
  if (page === "home") return [];

  const home: BreadcrumbItem = {
    label: "Home",
    path: "/",
    onClick: () => onNavigate("home"),
  };

  if (page === "shop") {
    return [home, { label: labels.shop, path: "/shop" }];
  }
  if (page === "product") {
    return [
      home,
      { label: labels.shop, path: "/shop", onClick: () => onNavigate("shop") },
      {
        label: productName ?? "Product",
        path: productSku ? `/product/${productSku}` : "/product",
      },
    ];
  }
  if (page === "about") {
    return [home, { label: labels.about, path: "/about" }];
  }
  if (page === "silver") {
    return [home, { label: "Silver rate", path: "/silver-rate" }];
  }
  return [home, { label: labels.contact, path: "/contact" }];
}

type Tone = "light" | "dark" | "gold" | "silver" | "heritage";

const toneStyles: Record<
  Tone,
  { wrap: string; link: string; current: string; sep: string }
> = {
  light: {
    wrap: "text-[#6B6B73]",
    link: "hover:text-[#181049]",
    current: "text-[#181049]",
    sep: "text-[#C8C4C0]",
  },
  dark: {
    wrap: "text-white/45",
    link: "hover:text-white",
    current: "text-white/85",
    sep: "text-white/25",
  },
  gold: {
    wrap: "text-white/45",
    link: "hover:text-[#E8C17A]",
    current: "text-[#E8C17A]",
    sep: "text-[#B8883A]/50",
  },
  silver: {
    wrap: "text-white/45",
    link: "hover:text-[#C0C0C8]",
    current: "text-[#C0C0C8]",
    sep: "text-[#C0C0C8]/40",
  },
  heritage: {
    wrap: "text-[#E8D5D0]/55",
    link: "hover:text-[#E8C17A]",
    current: "text-[#E8C17A]",
    sep: "text-[#E8C17A]/35",
  },
};

type Props = {
  items: BreadcrumbItem[];
  tone?: Tone;
  className?: string;
  /** Show a mobile Back control using the previous crumb */
  showMobileBack?: boolean;
};

/** Trail for Shop / Product / About / Contact - SEO nav + JSON-LD */
export function Breadcrumbs({
  items,
  tone = "light",
  className = "",
  showMobileBack = false,
}: Props) {
  if (items.length === 0) return null;
  const styles = toneStyles[tone];
  const parent = [...items].reverse().find((item) => item.onClick);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.path
        ? {
            item: item.path.startsWith("http")
              ? item.path
              : `https://nithyam.example${item.path}`,
          }
        : {}),
    })),
  };

  return (
    <div className={className}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {showMobileBack && parent?.onClick ? (
        <button
          type="button"
          onClick={parent.onClick}
          className={`mb-2 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] sm:hidden ${styles.link} ${styles.wrap}`}
        >
          <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          Back to {parent.label}
        </button>
      ) : null}

      <nav aria-label="Breadcrumb" className={`mb-2 ${styles.wrap}`}>
        <ol
          className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[10px] uppercase tracking-[0.14em] sm:text-[11px]"
          itemScope
          itemType="https://schema.org/BreadcrumbList"
        >
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <li
                key={`${item.label}-${i}`}
                className="inline-flex min-w-0 items-center gap-1.5"
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                {i > 0 ? (
                  <ChevronRight
                    className={`h-3 w-3 shrink-0 ${styles.sep}`}
                    aria-hidden
                  />
                ) : null}
                {isLast || !item.onClick ? (
                  <span
                    className={`min-w-0 truncate ${isLast ? styles.current : ""}`}
                    aria-current={isLast ? "page" : undefined}
                    itemProp="name"
                  >
                    {item.label}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={item.onClick}
                    className={`shrink-0 transition ${styles.link}`}
                    itemProp="name"
                  >
                    {item.label}
                  </button>
                )}
                <meta itemProp="position" content={String(i + 1)} />
                {item.path ? (
                  <meta
                    itemProp="item"
                    content={`https://nithyam.example${item.path}`}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
