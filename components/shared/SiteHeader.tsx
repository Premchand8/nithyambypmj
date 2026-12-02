"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BagSearchIcons } from "@/components/shared/SiteIcons";
import { SilverRateControl } from "@/components/shared/SilverRateControl";
import type { PreviewPage } from "@/lib/types";

export type NavLink = {
  id: PreviewPage;
  label: string;
};

export type ShopMenuItem = {
  id: string;
  label: string;
};

type Tone =
  | "overlay"
  | "overlay-light"
  | "solid-light"
  | "solid-dark"
  | "solid-navy"
  | "solid-heritage";

type Props = {
  page: PreviewPage;
  onNavigate: (page: PreviewPage) => void;
  links: readonly NavLink[];
  logoSrc: string;
  tone?: Tone;
  className?: string;
  /** Desktop hover + mobile expand under Shop */
  shopMenuItems?: readonly ShopMenuItem[];
  onShopCategory?: (id: string) => void;
  /** Account / login (icon in tools cluster) */
  onLoginClick?: () => void;
  loginLabel?: string;
  accountActive?: boolean;
  accountNeedsAttention?: boolean;
  bagCount?: number;
  onBagClick?: () => void;
  onSearchClick?: () => void;
};

/** Shared nav underline - fixed height so all items stay on one baseline */
const navUnderline =
  "relative inline-flex h-8 cursor-pointer items-center after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-left after:bg-current after:transition after:duration-200 after:ease-out";
const navUnderlineOff =
  "after:scale-x-0 after:opacity-0 hover:after:scale-x-100 hover:after:opacity-100";
const navUnderlineOn = "after:scale-x-100 after:opacity-100";

const toneStyles: Record<
  Tone,
  {
    bar: string;
    link: string;
    linkActive: string;
    icon: "light" | "dark";
    menu: string;
    menuLink: string;
    dropdown: string;
    dropdownLink: string;
  }
> = {
  overlay: {
    /* absolute overlay - must not consume layout height above 100dvh heroes */
    bar: "pointer-events-none absolute inset-x-0 top-0 z-40 bg-gradient-to-b from-[#181049]/70 via-[#181049]/20 to-transparent",
    link: "text-white/80 hover:text-white",
    linkActive: "text-white",
    icon: "dark",
    menu: "border-white/15 bg-[#181049]/95 text-white",
    menuLink: "text-white/80 hover:bg-white/10 hover:text-white",
    dropdown: "border-white/15 bg-[#181049] text-white shadow-xl",
    dropdownLink: "text-white/80 hover:bg-white/10 hover:text-white",
  },
  "overlay-light": {
    bar: "pointer-events-none absolute inset-x-0 top-0 z-40 bg-gradient-to-b from-[#FAF8F7]/95 via-[#FAF8F7]/50 to-transparent",
    link: "text-[#5A5A63] hover:text-[#181049]",
    linkActive: "text-[#181049]",
    icon: "light",
    menu: "border-[#E8E4E2] bg-[#FAF8F7]/98 text-[#161616]",
    menuLink: "text-[#3A3A42] hover:bg-black/5",
    dropdown: "border-[#E8E4E2] bg-white text-[#161616] shadow-xl",
    dropdownLink: "text-[#3A3A42] hover:bg-[#FAF8F7] hover:text-[#181049]",
  },
  "solid-light": {
    bar: "sticky top-0 z-40 border-b border-[#E8E4E2] bg-[#FAF8F7]/95 backdrop-blur-md",
    link: "text-[#5A5A63] hover:text-[#181049]",
    linkActive: "text-[#181049]",
    icon: "light",
    menu: "border-[#E8E4E2] bg-[#FAF8F7] text-[#161616]",
    menuLink: "text-[#3A3A42] hover:bg-black/5",
    dropdown: "border-[#E8E4E2] bg-white text-[#161616] shadow-xl",
    dropdownLink: "text-[#3A3A42] hover:bg-[#FAF8F7] hover:text-[#181049]",
  },
  "solid-dark": {
    bar: "sticky top-0 z-40 border-b border-white/10 bg-[#0E0E12]/95 backdrop-blur-md",
    link: "text-white/60 hover:text-white",
    linkActive: "text-white",
    icon: "dark",
    menu: "border-white/10 bg-[#0E0E12] text-white",
    menuLink: "text-white/80 hover:bg-white/10",
    dropdown: "border-white/10 bg-[#16161C] text-white shadow-xl",
    dropdownLink: "text-white/80 hover:bg-white/10 hover:text-white",
  },
  "solid-navy": {
    bar: "sticky top-0 z-40 border-b border-[#C0C0C8]/20 bg-[#181049]/95 backdrop-blur-md",
    link: "text-white/70 hover:text-[#C0C0C8]",
    linkActive: "text-[#C0C0C8]",
    icon: "dark",
    menu: "border-[#C0C0C8]/20 bg-[#120B36] text-white",
    menuLink: "text-white/85 hover:bg-white/5",
    dropdown: "border-[#C0C0C8]/20 bg-[#120B36] text-white shadow-xl",
    dropdownLink: "text-white/85 hover:bg-white/5 hover:text-[#C0C0C8]",
  },
  "solid-heritage": {
    bar: "sticky top-0 z-40 border-b border-[#E8C17A]/20 bg-[#5C1520]/95 backdrop-blur-md",
    link: "text-[#F8F4EC]/70 hover:text-[#E8C17A]",
    linkActive: "text-[#E8C17A]",
    icon: "dark",
    menu: "border-[#E8C17A]/20 bg-[#3D0E16] text-[#F8F4EC]",
    menuLink: "text-[#F8F4EC]/85 hover:bg-white/5",
    dropdown: "border-[#E8C17A]/20 bg-[#3D0E16] text-[#F8F4EC] shadow-xl",
    dropdownLink: "text-[#F8F4EC]/85 hover:bg-white/5 hover:text-[#E8C17A]",
  },
};

function navLinkClass(base: string, active: boolean) {
  return `${navUnderline} whitespace-nowrap text-[11px] uppercase leading-none tracking-[0.18em] transition ${base} ${
    active ? navUnderlineOn : navUnderlineOff
  }`;
}

/** Header: large centered Nithyam logo; nav left / tools right for balance */
export function SiteHeader({
  page,
  onNavigate,
  links,
  logoSrc,
  tone = "overlay",
  className = "",
  shopMenuItems,
  onShopCategory,
  onLoginClick,
  loginLabel = "Login",
  accountActive = false,
  accountNeedsAttention = false,
  bagCount = 0,
  onBagClick,
  onSearchClick,
}: Props) {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const styles = toneStyles[tone];
  const hasShopMenu = !!shopMenuItems && shopMenuItems.length > 0;

  useEffect(() => {
    setOpen(false);
    setShopOpen(false);
    setMobileShopOpen(false);
  }, [page]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobileShopOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function go(id: PreviewPage) {
    onNavigate(id);
    setOpen(false);
    setShopOpen(false);
    setMobileShopOpen(false);
  }

  function pickCategory(id: string) {
    onShopCategory?.(id);
    setShopOpen(false);
    setOpen(false);
    setMobileShopOpen(false);
  }

  const pe = "pointer-events-auto";
  const showMobileSilver = !open && page !== "silver";

  return (
    <header className={`${styles.bar} ${className}`}>
      {/* Mobile: true 3-col grid - logo never shares space with icons */}
      <div
        className={`shell grid h-14 w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:h-16 lg:hidden ${pe}`}
      >
        <div className="flex min-w-0 items-center justify-start overflow-hidden">
          {showMobileSilver ? (
            <SilverRateControl
              tone={styles.icon}
              onOpen={() => go("silver")}
              placement="under-menu"
            />
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => go("home")}
          className="shrink-0 justify-self-center px-1"
          aria-label="Nithyam home"
        >
          <Image
            src={logoSrc}
            alt="Nithyam by PMJ Jewels"
            width={200}
            height={60}
            className="h-7 w-auto max-w-[6.75rem] object-contain sm:h-8 sm:max-w-[8rem]"
            priority
          />
        </button>

        {/* Bag + menu only - search/account live in drawer to avoid clutter */}
        <div className="flex items-center justify-end gap-0.5">
          <button
            type="button"
            aria-label={
              bagCount > 0
                ? `Shopping bag, ${bagCount} items`
                : "Shopping bag, empty"
            }
            onClick={onBagClick}
            className={`relative inline-flex h-8 w-8 items-center justify-center rounded-full ${styles.link}`}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.4} />
            <span
              className={`absolute -right-0.5 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full px-0.5 text-[8px] font-medium leading-none tabular-nums ${
                styles.icon === "dark"
                  ? bagCount > 0
                    ? "bg-white text-[#181049]"
                    : "bg-white/20 text-white/80"
                  : bagCount > 0
                    ? "bg-[#181049] text-white"
                    : "bg-[#E8E4E2] text-[#6B6B73]"
              }`}
            >
              {bagCount > 99 ? "99+" : bagCount}
            </span>
          </button>
          <button
            type="button"
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${styles.link}`}
            aria-expanded={open}
            aria-controls="site-mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Desktop: centred logo + nav left / tools right */}
      <div className="shell relative hidden h-20 w-full items-center lg:flex">
        <button
          type="button"
          onClick={() => go("home")}
          className={`absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 ${pe}`}
          aria-label="Nithyam home"
        >
          <Image
            src={logoSrc}
            alt="Nithyam by PMJ Jewels"
            width={320}
            height={96}
            className="h-14 w-auto max-w-[320px] object-contain"
            priority
          />
        </button>

        <nav
          className={`relative z-20 flex min-w-0 items-center gap-5 pr-[min(30vw,180px)] xl:gap-7 ${pe}`}
          aria-label="Primary"
        >
          {links.map((link) => {
            if (link.id === "shop" && hasShopMenu) {
              return (
                <div
                  key={link.id}
                  className="relative inline-flex h-8 items-center"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => go("shop")}
                    onFocus={() => setShopOpen(true)}
                    aria-expanded={shopOpen}
                    aria-haspopup="menu"
                    className={navLinkClass(
                      page === "shop" || shopOpen
                        ? styles.linkActive
                        : styles.link,
                      page === "shop" || shopOpen,
                    )}
                  >
                    {link.label}
                  </button>
                  {shopOpen ? (
                    <div
                      role="menu"
                      aria-label="Shop categories"
                      className={`absolute left-0 top-full z-50 mt-0 min-w-[14rem] border py-2 ${styles.dropdown}`}
                    >
                      {/* Bridge hover gap between label and panel */}
                      <div className="absolute inset-x-0 -top-2 h-2" aria-hidden />
                      {shopMenuItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => pickCategory(item.id)}
                          className={`block w-full cursor-pointer px-4 py-2.5 text-left text-[12px] tracking-wide transition ${styles.dropdownLink}`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className={navLinkClass(
                  page === link.id ? styles.linkActive : styles.link,
                  page === link.id,
                )}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div
          className={`relative z-20 ml-auto flex items-center justify-end gap-3 pl-[min(30vw,200px)] xl:gap-4 ${pe}`}
        >
          <SilverRateControl
            tone={styles.icon}
            onOpen={() => go("silver")}
            placement="header"
          />
          <div
            className={`h-5 w-px ${
              styles.icon === "dark" ? "bg-white/20" : "bg-[#E0DCD9]"
            }`}
            aria-hidden
          />
          <BagSearchIcons
            tone={styles.icon}
            bagCount={bagCount}
            onBagClick={onBagClick}
            onSearchClick={onSearchClick}
            onAccountClick={onLoginClick}
            accountLabel={loginLabel}
            accountActive={accountActive}
            accountNeedsAttention={accountNeedsAttention}
          />
        </div>
      </div>

      {open ? (
        <div
          id="site-mobile-nav"
          className={`pointer-events-auto absolute inset-x-0 top-full z-50 border-b shadow-xl ${styles.menu}`}
        >
          <nav className="shell flex flex-col py-3">
            {onSearchClick ? (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onSearchClick();
                }}
                className={`rounded-sm px-3 py-3 text-left text-sm tracking-wide ${styles.menuLink}`}
              >
                Search
              </button>
            ) : null}
            {onLoginClick ? (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onLoginClick();
                }}
                className={`rounded-sm px-3 py-3 text-left text-sm tracking-wide ${styles.menuLink}`}
              >
                {loginLabel}
                {accountNeedsAttention ? " · required" : ""}
              </button>
            ) : null}
            {onBagClick ? (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onBagClick();
                }}
                className={`rounded-sm px-3 py-3 text-left text-sm tracking-wide ${styles.menuLink}`}
              >
                Bag{bagCount > 0 ? ` (${bagCount})` : ""}
              </button>
            ) : null}
            {links.map((link) => {
              if (link.id === "shop" && hasShopMenu) {
                return (
                  <div key={link.id} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setMobileShopOpen((v) => !v)}
                      aria-expanded={mobileShopOpen}
                      className={`flex items-center justify-between rounded-sm px-3 py-3 text-left text-sm tracking-wide ${styles.menuLink} ${
                        page === "shop" ? "font-medium" : ""
                      }`}
                    >
                      {link.label}
                      <span className="text-xs opacity-60">
                        {mobileShopOpen ? "−" : "+"}
                      </span>
                    </button>
                    {mobileShopOpen ? (
                      <div className="mb-1 ml-3 flex flex-col border-l border-current/15 pl-3">
                        {shopMenuItems.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => pickCategory(item.id)}
                            className={`rounded-sm px-3 py-2.5 text-left text-sm tracking-wide ${styles.menuLink}`}
                          >
                            {item.label}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => go("shop")}
                          className={`rounded-sm px-3 py-2.5 text-left text-sm tracking-wide ${styles.menuLink}`}
                        >
                          View all
                        </button>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => go(link.id)}
                  className={`rounded-sm px-3 py-3 text-left text-sm tracking-wide ${styles.menuLink} ${
                    page === link.id ? "font-medium" : ""
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
