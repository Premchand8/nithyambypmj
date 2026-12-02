"use client";

import { FormEvent, useState } from "react";
import {
  isValidGstin,
  type AuthUser,
  type UserAddress,
} from "./useAuthSession";

type Props = {
  mobile: string;
  initial?: Partial<AuthUser>;
  title?: string;
  submitLabel?: string;
  onSubmit: (user: AuthUser) => void;
  onCancel?: () => void;
  cancelLabel?: string;
  onLogout?: () => void;
};

const field =
  "mt-1.5 w-full rounded-lg border border-[#E0DCD9] bg-white px-3 py-2.5 text-sm text-[#181049] outline-none focus:border-[#181049]";

const sectionTitle =
  "text-[11px] font-semibold uppercase tracking-[0.14em] text-[#181049]";

function AddressFields({
  value,
  onChange,
  prefix,
}: {
  value: UserAddress;
  onChange: (next: UserAddress) => void;
  prefix: string;
}) {
  return (
    <div className="space-y-3">
      <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B73]">
        Address line 1 *
        <input
          className={field}
          value={value.line1}
          onChange={(e) => onChange({ ...value, line1: e.target.value })}
          autoComplete={`${prefix} address-line1`}
          required
        />
      </label>
      <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B73]">
        Address line 2
        <input
          className={field}
          value={value.line2 ?? ""}
          onChange={(e) => onChange({ ...value, line2: e.target.value })}
          autoComplete={`${prefix} address-line2`}
        />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B73]">
          City *
          <input
            className={field}
            value={value.city}
            onChange={(e) => onChange({ ...value, city: e.target.value })}
            autoComplete={`${prefix} address-level2`}
            required
          />
        </label>
        <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B73]">
          State *
          <input
            className={field}
            value={value.state}
            onChange={(e) => onChange({ ...value, state: e.target.value })}
            autoComplete={`${prefix} address-level1`}
            required
          />
        </label>
      </div>
      <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B73]">
        PIN code *
        <input
          className={field}
          inputMode="numeric"
          value={value.pincode}
          onChange={(e) =>
            onChange({
              ...value,
              pincode: e.target.value.replace(/\D/g, "").slice(0, 6),
            })
          }
          autoComplete={`${prefix} postal-code`}
          required
        />
      </label>
    </div>
  );
}

function cleanAddress(a: UserAddress): UserAddress {
  return {
    line1: a.line1.trim(),
    line2: a.line2?.trim() || undefined,
    city: a.city.trim(),
    state: a.state.trim(),
    pincode: a.pincode.trim(),
  };
}

function isAddrOk(a: UserAddress) {
  return (
    a.line1.trim() &&
    a.city.trim() &&
    a.state.trim() &&
    /^\d{6}$/.test(a.pincode.trim())
  );
}

/** Edit form for shipping, billing, GST + GST address */
export function ProfileAddressForm({
  mobile,
  initial,
  title = "Complete your profile",
  submitLabel = "Save & continue",
  onSubmit,
  onCancel,
  cancelLabel = "Skip for now",
  onLogout,
}: Props) {
  const seedShip =
    initial?.shippingAddress ?? initial?.address ?? {
      line1: "",
      line2: "",
      city: "",
      state: "",
      pincode: "",
    };
  const seedBill = initial?.billingAddress ?? seedShip;
  const seedGst = initial?.gstAddress ?? seedBill;

  const [name, setName] = useState(initial?.name ?? "");
  const [email, setEmail] = useState(initial?.email ?? "");
  const [shipping, setShipping] = useState<UserAddress>({
    line1: seedShip.line1 ?? "",
    line2: seedShip.line2 ?? "",
    city: seedShip.city ?? "",
    state: seedShip.state ?? "",
    pincode: seedShip.pincode ?? "",
  });
  const [billingSame, setBillingSame] = useState(
    initial?.billingSameAsShipping ?? true,
  );
  const [billing, setBilling] = useState<UserAddress>({
    line1: seedBill.line1 ?? "",
    line2: seedBill.line2 ?? "",
    city: seedBill.city ?? "",
    state: seedBill.state ?? "",
    pincode: seedBill.pincode ?? "",
  });
  const [needsGst, setNeedsGst] = useState(initial?.needsGstInvoice ?? false);
  const [gstin, setGstin] = useState(initial?.gstin ?? "");
  const [companyName, setCompanyName] = useState(initial?.companyName ?? "");
  const [gstSame, setGstSame] = useState(
    initial?.gstAddressSameAsBilling ?? true,
  );
  const [gstAddress, setGstAddress] = useState<UserAddress>({
    line1: seedGst.line1 ?? "",
    line2: seedGst.line2 ?? "",
    city: seedGst.city ?? "",
    state: seedGst.state ?? "",
    pincode: seedGst.pincode ?? "",
  });
  const [error, setError] = useState("");

  function save(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Full name is mandatory.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Valid email is mandatory.");
      return;
    }
    if (!isAddrOk(shipping)) {
      setError("Complete shipping address (incl. 6-digit PIN).");
      return;
    }
    const bill = billingSame ? shipping : billing;
    if (!isAddrOk(bill)) {
      setError("Complete billing address (incl. 6-digit PIN).");
      return;
    }
    if (needsGst) {
      if (!companyName.trim()) {
        setError("Company / trade name is required for GST invoice.");
        return;
      }
      if (!isValidGstin(gstin)) {
        setError("Enter a valid 15-character GSTIN.");
        return;
      }
      const gstAddr = gstSame ? bill : gstAddress;
      if (!isAddrOk(gstAddr)) {
        setError("Complete GST registered address.");
        return;
      }
    }

    const shippingClean = cleanAddress(shipping);
    const billingClean = billingSame
      ? shippingClean
      : cleanAddress(billing);
    const gstClean =
      needsGst && gstSame
        ? billingClean
        : needsGst
          ? cleanAddress(gstAddress)
          : cleanAddress({
              line1: "",
              city: "",
              state: "",
              pincode: "",
            });

    onSubmit({
      mobile,
      name: name.trim(),
      email: email.trim(),
      shippingAddress: shippingClean,
      billingAddress: billingClean,
      billingSameAsShipping: billingSame,
      address: shippingClean,
      needsGstInvoice: needsGst,
      gstin: needsGst ? gstin.trim().toUpperCase() : "",
      companyName: needsGst ? companyName.trim() : "",
      gstAddress: needsGst ? gstClean : cleanAddress({
        line1: "",
        city: "",
        state: "",
        pincode: "",
      }),
      gstAddressSameAsBilling: needsGst ? gstSame : true,
    });
  }

  return (
    <form className="space-y-4 px-5 pb-6 pt-2 sm:px-6" onSubmit={save}>
      <div>
        <h3 className="text-center text-lg font-semibold text-[#181049]">
          {title}
        </h3>
        <p className="mt-1 text-center text-xs text-[#6B6B73]">
          +91 {mobile} · shipping, billing & GST
        </p>
      </div>

      <section className="space-y-3">
        <p className={sectionTitle}>Account</p>
        <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B73]">
          Full name *
          <input
            className={field}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />
        </label>
        <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B73]">
          Email *
          <input
            type="email"
            className={field}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>
      </section>

      <section className="space-y-3 border-t border-[#F0EDE9] pt-4">
        <p className={sectionTitle}>Shipping address *</p>
        <AddressFields
          value={shipping}
          onChange={setShipping}
          prefix="shipping"
        />
      </section>

      <section className="space-y-3 border-t border-[#F0EDE9] pt-4">
        <p className={sectionTitle}>Billing address *</p>
        <label className="flex items-start gap-2 text-xs leading-5 text-[#5A5A63]">
          <input
            type="checkbox"
            checked={billingSame}
            onChange={(e) => setBillingSame(e.target.checked)}
            className="mt-0.5"
          />
          Billing address same as shipping
        </label>
        {!billingSame ? (
          <AddressFields
            value={billing}
            onChange={setBilling}
            prefix="billing"
          />
        ) : null}
      </section>

      <section className="space-y-3 border-t border-[#F0EDE9] pt-4">
        <p className={sectionTitle}>GST details</p>
        <label className="flex items-start gap-2 text-xs leading-5 text-[#5A5A63]">
          <input
            type="checkbox"
            checked={needsGst}
            onChange={(e) => setNeedsGst(e.target.checked)}
            className="mt-0.5"
          />
          I need a GST tax invoice
        </label>
        {needsGst ? (
          <>
            <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B73]">
              Company / trade name *
              <input
                className={field}
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                autoComplete="organization"
                required={needsGst}
              />
            </label>
            <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B73]">
              GSTIN *
              <input
                className={`${field} uppercase tracking-wide`}
                value={gstin}
                onChange={(e) =>
                  setGstin(
                    e.target.value
                      .toUpperCase()
                      .replace(/[^0-9A-Z]/g, "")
                      .slice(0, 15),
                  )
                }
                placeholder="22AAAAA0000A1Z5"
                required={needsGst}
              />
            </label>
            <p className={`${sectionTitle} pt-2`}>GST registered address *</p>
            <label className="flex items-start gap-2 text-xs leading-5 text-[#5A5A63]">
              <input
                type="checkbox"
                checked={gstSame}
                onChange={(e) => setGstSame(e.target.checked)}
                className="mt-0.5"
              />
              GST address same as billing
            </label>
            {!gstSame ? (
              <AddressFields
                value={gstAddress}
                onChange={setGstAddress}
                prefix="gst"
              />
            ) : null}
          </>
        ) : (
          <p className="text-[11px] leading-4 text-[#9A9AA3]">
            Individual / no GSTIN - standard retail invoice.
          </p>
        )}
      </section>

      {error ? <p className="text-center text-sm text-[#9B1C2E]">{error}</p> : null}

      <button
        type="submit"
        className="w-full rounded-full bg-[#181049] py-3.5 text-sm font-medium text-white"
      >
        {submitLabel}
      </button>
      {onCancel ? (
        <button
          type="button"
          onClick={onCancel}
          className="w-full text-xs uppercase tracking-[0.14em] text-[#6B6B73]"
        >
          {cancelLabel}
        </button>
      ) : null}
      {onLogout ? (
        <button
          type="button"
          onClick={onLogout}
          className="w-full border border-[#E0DCD9] py-3 text-xs uppercase tracking-[0.14em] text-[#9B1C2E]"
        >
          Logout
        </button>
      ) : null}
    </form>
  );
}
