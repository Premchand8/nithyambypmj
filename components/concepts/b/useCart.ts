"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "nithyam-b-cart";

export type CartLine = { productId: string; qty: number };

function read(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(lines: CartLine[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* ignore */
  }
}

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    setLines(read());
  }, []);

  const count = lines.reduce((n, l) => n + l.qty, 0);

  const add = useCallback((productId: string, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === productId);
      const next = existing
        ? prev.map((l) =>
            l.productId === productId
              ? { ...l, qty: Math.min(99, l.qty + qty) }
              : l,
          )
        : [...prev, { productId, qty }];
      write(next);
      return next;
    });
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setLines((prev) => {
      const next =
        qty <= 0
          ? prev.filter((l) => l.productId !== productId)
          : prev.map((l) =>
              l.productId === productId
                ? { ...l, qty: Math.min(99, qty) }
                : l,
            );
      write(next);
      return next;
    });
  }, []);

  const remove = useCallback((productId: string) => {
    setLines((prev) => {
      const next = prev.filter((l) => l.productId !== productId);
      write(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setLines([]);
    write([]);
  }, []);

  return { lines, count, add, setQty, remove, clear };
}
