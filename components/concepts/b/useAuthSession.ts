"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "nithyam-b-auth";

export type UserAddress = {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
};

export type AuthUser = {
  mobile: string;
  name: string;
  email: string;
  /** @deprecated prefer shippingAddress - kept for older bag copy */
  address: UserAddress;
  shippingAddress: UserAddress;
  billingAddress: UserAddress;
  billingSameAsShipping: boolean;
  needsGstInvoice: boolean;
  gstin: string;
  companyName: string;
  gstAddress: UserAddress;
  gstAddressSameAsBilling: boolean;
};

const emptyAddress = (): UserAddress => ({
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
});

function readAddress(raw: unknown): UserAddress {
  if (!raw || typeof raw !== "object") return emptyAddress();
  const a = raw as Partial<UserAddress>;
  return {
    line1: typeof a.line1 === "string" ? a.line1 : "",
    line2: typeof a.line2 === "string" ? a.line2 : "",
    city: typeof a.city === "string" ? a.city : "",
    state: typeof a.state === "string" ? a.state : "",
    pincode: typeof a.pincode === "string" ? a.pincode : "",
  };
}

export function addressFilled(a: UserAddress | null | undefined): boolean {
  if (!a) return false;
  return Boolean(
    a.line1?.trim() &&
      a.city?.trim() &&
      a.state?.trim() &&
      /^\d{6}$/.test(a.pincode ?? ""),
  );
}

export function formatAddressLine(a: UserAddress): string {
  return [a.line1, a.line2, a.city, a.state, a.pincode]
    .map((x) => x?.trim())
    .filter(Boolean)
    .join(", ");
}

/** GSTIN: 15 chars, standard India format */
export function isValidGstin(value: string): boolean {
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(
    value.trim().toUpperCase(),
  );
}

export function isProfileComplete(user: AuthUser | null | undefined): boolean {
  if (!user) return false;
  if (!user.name?.trim() || !user.email?.trim()) return false;
  if (!addressFilled(user.shippingAddress)) return false;
  const billing = user.billingSameAsShipping
    ? user.shippingAddress
    : user.billingAddress;
  if (!addressFilled(billing)) return false;
  if (user.needsGstInvoice) {
    if (!isValidGstin(user.gstin) || !user.companyName?.trim()) return false;
    const gstAddr = user.gstAddressSameAsBilling
      ? billing
      : user.gstAddress;
    if (!addressFilled(gstAddr)) return false;
  }
  return true;
}

/** Minimal session after OTP - address/GST can wait until checkout */
export function createMinimalUser(mobile: string): AuthUser {
  const blank = emptyAddress();
  return {
    mobile,
    name: "",
    email: "",
    shippingAddress: blank,
    billingAddress: blank,
    billingSameAsShipping: true,
    address: blank,
    needsGstInvoice: false,
    gstin: "",
    companyName: "",
    gstAddress: blank,
    gstAddressSameAsBilling: true,
  };
}

function normalize(raw: unknown): AuthUser | null {
  if (!raw || typeof raw !== "object") return null;
  const u = raw as Partial<AuthUser> & { mobile?: string };
  if (!u.mobile) return null;

  const legacy = readAddress(u.address);
  const shipping = u.shippingAddress
    ? readAddress(u.shippingAddress)
    : legacy;
  const billingSame =
    typeof u.billingSameAsShipping === "boolean"
      ? u.billingSameAsShipping
      : true;
  const billing = u.billingAddress
    ? readAddress(u.billingAddress)
    : shipping;
  const gstSame =
    typeof u.gstAddressSameAsBilling === "boolean"
      ? u.gstAddressSameAsBilling
      : true;

  return {
    mobile: String(u.mobile),
    name: typeof u.name === "string" ? u.name : "",
    email: typeof u.email === "string" ? u.email : "",
    shippingAddress: shipping,
    billingAddress: billing,
    billingSameAsShipping: billingSame,
    address: shipping,
    needsGstInvoice: Boolean(u.needsGstInvoice),
    gstin: typeof u.gstin === "string" ? u.gstin : "",
    companyName: typeof u.companyName === "string" ? u.companyName : "",
    gstAddress: u.gstAddress ? readAddress(u.gstAddress) : billing,
    gstAddressSameAsBilling: gstSame,
  };
}

function read(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    return normalize(JSON.parse(raw));
  } catch {
    return null;
  }
}

function persist(user: AuthUser | null) {
  try {
    if (!user) window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, JSON.stringify(user));
  } catch {
    /* ignore */
  }
}

export function useAuthSession() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(read());
    setReady(true);
  }, []);

  const login = useCallback((next: AuthUser) => {
    setUser(next);
    persist(next);
  }, []);

  const updateProfile = useCallback((patch: AuthUser) => {
    setUser(patch);
    persist(patch);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    persist(null);
  }, []);

  return {
    user,
    ready,
    login,
    updateProfile,
    logout,
    profileComplete: isProfileComplete(user),
  };
}
