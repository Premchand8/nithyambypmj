"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { brand } from "@/lib/brand";
import { featuredProducts, products } from "@/lib/products";
import { Breadcrumbs, buildPageCrumbs } from "@/components/shared/Breadcrumbs";
import { Reveal } from "@/components/shared/Reveal";
import { SearchModal } from "@/components/shared/SearchModal";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SilverRatesView } from "@/components/shared/SilverRatesView";
import { BagDrawer } from "@/components/concepts/b/BagDrawer";
import { ContactPageB } from "@/components/concepts/b/ContactPageB";
import { HeroBannerB } from "@/components/concepts/b/HeroBannerB";
import { MobileLoginModal } from "@/components/concepts/b/MobileLoginModal";
import { PolarizedFavourites } from "@/components/concepts/b/PolarizedFavourites";
import { PolarizedShopCard } from "@/components/concepts/b/PolarizedShopCard";
import { ProductDetailB } from "@/components/concepts/b/ProductDetailB";
import { SiteFooterB } from "@/components/concepts/b/SiteFooterB";
import { StoryShowcaseB } from "@/components/concepts/b/StoryShowcaseB";
import { TestimonialsB } from "@/components/concepts/b/TestimonialsB";
import {
  isProfileComplete,
  useAuthSession,
} from "@/components/concepts/b/useAuthSession";
import { useCart } from "@/components/concepts/b/useCart";
import type { ConceptProps } from "./types";

const links = [
  { id: "home" as const, label: "Home" },
  { id: "shop" as const, label: "Shop" },
  { id: "about" as const, label: "About" },
  { id: "contact" as const, label: "Contact" },
];

const shopMenuItems = [
  { id: "wedding", label: "Wedding Collection" },
  { id: "pooja", label: "Pooja Articles" },
  { id: "gifting", label: "Gifting" },
  { id: "coins", label: "Coins & bars" },
  { id: "divine", label: "Devine Collections" },
] as const;

const crumbLabels = {
  shop: "Shop",
  about: "About",
  contact: "Contact",
};

/** Persona B - Modern Minimal: sticky light nav, split 100svh hero, airy grids */
export function ConceptB({
  page,
  onNavigate,
  onBack,
  activeProduct,
  onOpenProduct,
}: ConceptProps) {
  const [shopCategoryId, setShopCategoryId] = useState<string | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginMode, setLoginMode] = useState<"login" | "profile">("login");
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutNote, setCheckoutNote] = useState(false);
  const { user, ready, login, updateProfile, logout, profileComplete } =
    useAuthSession();
  const {
    lines,
    count: bagCount,
    add: addToCart,
    setQty,
    remove,
    clear,
  } = useCart();
  const PAGE_SIZE = 4;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const headerTone = page === "home" ? "overlay-light" : "solid-light";
  const crumbs = buildPageCrumbs({
    page,
    labels: crumbLabels,
    productName: activeProduct.name,
    productSku: activeProduct.sku,
    onNavigate,
  });
  const activeShopCategory =
    shopMenuItems.find((c) => c.id === shopCategoryId)?.label ?? null;

  function openLogin() {
    setLoginMode("login");
    setLoginOpen(true);
  }

  function openProfile() {
    setLoginMode("profile");
    setLoginOpen(true);
  }

  useEffect(() => {
    if (page !== "shop") return;
    setVisibleCount(PAGE_SIZE);
  }, [page, shopCategoryId, PAGE_SIZE]);

  const loadMore = useCallback(() => {
    setVisibleCount((n) => Math.min(products.length, n + PAGE_SIZE));
  }, [PAGE_SIZE]);

  useEffect(() => {
    if (page !== "shop") return;
    const node = loadMoreRef.current;
    if (!node || visibleCount >= products.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) loadMore();
      },
      { rootMargin: "240px 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [page, visibleCount, loadMore]);

  return (
    <div
      className="concept-b relative flex min-h-dvh w-full max-w-[100vw] flex-col overflow-x-clip bg-[#FAF8F7] text-[#161616] [--font-display:var(--font-baskerville)]"
    >
      <SiteHeader
        page={page}
        onNavigate={(next) => {
          if (next !== "shop") setShopCategoryId(null);
          onNavigate(next);
        }}
        links={links}
        logoSrc={brand.logos.indigo}
        tone={headerTone}
        shopMenuItems={shopMenuItems}
        onShopCategory={(id) => {
          setShopCategoryId(id);
          onNavigate("shop");
        }}
        loginLabel={user ? "Profile" : "Login"}
        accountActive={!!user}
        accountNeedsAttention={!!user && !profileComplete}
        onLoginClick={() => {
          if (user) openProfile();
          else openLogin();
        }}
        bagCount={bagCount}
        onBagClick={() => setBagOpen(true)}
        onSearchClick={() => setSearchOpen(true)}
      />

      {page === "home" && (
        <>
          <HeroBannerB onNavigate={onNavigate} />

          <PolarizedFavourites
            products={featuredProducts.slice(0, 4)}
            onOpen={onOpenProduct}
            onViewAll={() => onNavigate("shop")}
          />

          <StoryShowcaseB
            onNavigate={onNavigate}
            onBrowseCollection={(id) => {
              setShopCategoryId(id);
              onNavigate("shop");
            }}
          />

          <TestimonialsB />
        </>
      )}

      {page === "shop" && (
        <section className="brand-pattern-light-soft pb-[var(--space-section)] pt-10 md:pt-14">
          <div className="shell">
            <Breadcrumbs items={crumbs} tone="light" />
            <h1 className="font-[family-name:var(--font-baskerville)] text-[length:var(--type-display)] text-[#181049]">
              {activeShopCategory ?? "Shop"}
            </h1>
            <p className="mt-1 text-sm text-[#6B6B73]">
              {activeShopCategory
                ? "Sample pricing only · category from Shop menu"
                : "Sample pricing only"}
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3] sm:hidden">
              Swipe images · 4 in view
            </p>
            <div className="mt-6 grid grid-cols-2 items-start gap-x-3 gap-y-5 sm:mt-8 sm:gap-x-5 sm:gap-y-7 md:grid-cols-3 lg:grid-cols-4 xl:gap-x-6 xl:gap-y-8">
              {products.slice(0, visibleCount).map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 70}>
                  <PolarizedShopCard
                    product={p}
                    priority={i < 4}
                    onOpen={onOpenProduct}
                    onAddToCart={(product) => {
                      addToCart(product.id, 1);
                      setBagOpen(true);
                    }}
                  />
                </Reveal>
              ))}
            </div>
            {visibleCount < products.length ? (
              <div
                ref={loadMoreRef}
                className="flex flex-col items-center gap-3 py-10"
              >
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                  Loading more…
                </p>
                <button
                  type="button"
                  onClick={loadMore}
                  className="anim-cta text-xs uppercase tracking-[0.14em] text-[#181049] underline underline-offset-4"
                >
                  Load more products
                </button>
              </div>
            ) : (
              <p className="py-10 text-center text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                {products.length} pieces · end of list
              </p>
            )}
          </div>
        </section>
      )}

      {page === "product" && (
        <ProductDetailB
          product={activeProduct}
          crumbs={crumbs}
          onBack={() => onBack("shop")}
          isLoggedIn={!!user}
          onRequireLogin={() => {
            openLogin();
          }}
          onAddToCart={(p, qty) => {
            addToCart(p.id, qty);
            setBagOpen(true);
          }}
        />
      )}

      {page === "about" && (
        <Reveal as="section" className="shell max-w-3xl py-[var(--space-section)]">
          <Breadcrumbs items={crumbs} tone="light" />
          <h1 className="font-[family-name:var(--font-baskerville)] text-[length:var(--type-display)] text-[#181049]">
            About us
          </h1>
          <p className="mt-8 text-[length:var(--type-body)] leading-8 text-[#4A4A52]">
            Nithyam is handcrafted silver jewellery by PMJ Jewels. More of our story will
            appear here shortly.
          </p>
        </Reveal>
      )}

      {page === "contact" && <ContactPageB crumbs={crumbs} />}

      {page === "silver" && (
        <SilverRatesView
          tone="light"
          crumbs={crumbs}
          onBack={() => onBack("home")}
        />
      )}

      <SiteFooterB onNavigate={onNavigate} />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={products}
        onOpenProduct={onOpenProduct}
      />

      <MobileLoginModal
        open={loginOpen}
        mode={loginMode}
        existingUser={user}
        onClose={() => setLoginOpen(false)}
        onLogout={() => {
          logout();
        }}
        onSuccess={(next) => {
          if (loginMode === "profile") updateProfile(next);
          else login(next);
          setLoginOpen(false);
        }}
      />

      <BagDrawer
        open={bagOpen}
        onClose={() => {
          setBagOpen(false);
          setCheckoutNote(false);
        }}
        lines={lines}
        products={products}
        onSetQty={setQty}
        onRemove={remove}
        user={user}
        profileComplete={profileComplete}
        onLogin={() => {
          setBagOpen(false);
          openLogin();
        }}
        onEditProfile={() => {
          setBagOpen(false);
          openProfile();
        }}
        onCheckout={() => {
          if (!profileComplete) {
            setBagOpen(false);
            openProfile();
            return;
          }
          setCheckoutNote(true);
          clear();
        }}
      />

      {checkoutNote ? (
        <div className="fixed bottom-4 left-1/2 z-[95] w-[min(92vw,24rem)] -translate-x-1/2 rounded-sm bg-[#181049] px-4 py-3 text-center text-xs text-white shadow-lg">
          Order preview placed · proforma will follow.{" "}
          <button
            type="button"
            className="underline"
            onClick={() => setCheckoutNote(false)}
          >
            Dismiss
          </button>
        </div>
      ) : null}
    </div>
  );
}
