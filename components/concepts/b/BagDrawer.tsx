"use client";

import Image from "next/image";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { formatSamplePrice } from "@/lib/products";
import type { Product } from "@/lib/types";
import type { CartLine } from "./useCart";
import type { AuthUser } from "./useAuthSession";

type Props = {
  open: boolean;
  onClose: () => void;
  lines: CartLine[];
  products: Product[];
  onSetQty: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
  user: AuthUser | null;
  profileComplete: boolean;
  onLogin: () => void;
  onEditProfile: () => void;
  onCheckout: () => void;
};

/** Responsive bag drawer - full-width on phone, side panel on desktop */
export function BagDrawer({
  open,
  onClose,
  lines,
  products,
  onSetQty,
  onRemove,
  user,
  profileComplete,
  onLogin,
  onEditProfile,
  onCheckout,
}: Props) {
  if (!open) return null;

  const items = lines
    .map((line) => {
      const product = products.find((p) => p.id === line.productId);
      if (!product) return null;
      return { line, product };
    })
    .filter(Boolean) as { line: CartLine; product: Product }[];

  const total = items.reduce(
    (sum, { line, product }) => sum + product.samplePriceInr * line.qty,
    0,
  );

  return (
    <div className="fixed inset-0 z-[85]">
      <button
        type="button"
        aria-label="Close bag"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      <aside
        className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] w-full flex-col rounded-t-2xl bg-white shadow-2xl sm:inset-y-0 sm:right-0 sm:left-auto sm:max-h-none sm:w-[min(100%,24rem)] sm:rounded-none md:w-[26rem]"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-[#E0DCD9] sm:hidden" />
        <div className="flex items-center justify-between border-b border-[#E8E4E2] px-4 py-3 sm:px-5 sm:py-4">
          <div>
            <p className="font-[family-name:var(--font-baskerville)] text-xl text-[#181049]">
              Your bag
            </p>
            <p className="text-xs text-[#6B6B73]">
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-[#E8E4E2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
          {items.length === 0 ? (
            <p className="py-16 text-center text-sm text-[#6B6B73]">
              Your bag is empty. Add a piece from the product page.
            </p>
          ) : (
            <ul className="space-y-4">
              {items.map(({ line, product }) => (
                <li
                  key={product.id}
                  className="flex gap-3 border-b border-[#F0EDE9] pb-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-[#F3F1F2]">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#181049]">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-sm tabular-nums text-[#5A5A63]">
                      {formatSamplePrice(product.samplePriceInr)}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-[#E0DCD9]">
                        <button
                          type="button"
                          aria-label="Decrease"
                          className="px-2 py-1.5"
                          onClick={() => onSetQty(product.id, line.qty - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-7 text-center text-xs tabular-nums">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase"
                          className="px-2 py-1.5"
                          onClick={() => onSetQty(product.id, line.qty + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label="Remove"
                        onClick={() => onRemove(product.id)}
                        className="text-[#9A9AA3] hover:text-[#9B1C2E]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[#E8E4E2] px-4 py-4 sm:px-5">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-[#6B6B73]">Subtotal</span>
            <span className="tabular-nums text-[#181049]">
              {formatSamplePrice(total)}
            </span>
          </div>

          {!user ? (
            <button
              type="button"
              onClick={onLogin}
              className="w-full rounded-sm bg-[#181049] py-3.5 text-xs uppercase tracking-[0.14em] text-white"
            >
              Login to checkout
            </button>
          ) : !profileComplete ? (
            <button
              type="button"
              onClick={onEditProfile}
              className="w-full rounded-sm bg-[#181049] py-3.5 text-xs uppercase tracking-[0.14em] text-white"
            >
              Save address to checkout
            </button>
          ) : (
            <>
              <p className="mb-2 text-[11px] leading-4 text-[#6B6B73]">
                Ship to {user.name} ·{" "}
                {(user.shippingAddress ?? user.address).city},{" "}
                {(user.shippingAddress ?? user.address).pincode}
                {user.needsGstInvoice ? " · GST" : ""}
                <button
                  type="button"
                  onClick={onEditProfile}
                  className="ml-1 underline"
                >
                  Profile
                </button>
              </p>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={onCheckout}
                className="w-full rounded-sm bg-[#181049] py-3.5 text-xs uppercase tracking-[0.14em] text-white disabled:opacity-50"
              >
                Proceed to checkout
              </button>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
