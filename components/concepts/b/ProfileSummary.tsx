"use client";

import {
  formatAddressLine,
  type AuthUser,
} from "./useAuthSession";

type Props = {
  user: AuthUser;
  onEdit: () => void;
  onClose: () => void;
  onLogout?: () => void;
};

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-[#F0EDE9] py-2.5 last:border-b-0">
      <p className="text-[10px] uppercase tracking-[0.12em] text-[#9A9AA3]">
        {label}
      </p>
      <p className="mt-1 text-sm leading-5 text-[#181049]">{value}</p>
    </div>
  );
}

/** Concise saved-profile view - edit only when requested */
export function ProfileSummary({ user, onEdit, onClose, onLogout }: Props) {
  const ship = user.shippingAddress ?? user.address;
  const bill = user.billingSameAsShipping
    ? ship
    : user.billingAddress;
  const gstAddr = user.gstAddressSameAsBilling
    ? bill
    : user.gstAddress;

  return (
    <div className="space-y-4 px-5 pb-6 pt-2 sm:px-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-[#181049]">Your profile</h3>
        <p className="mt-1 text-xs text-[#6B6B73]">+91 {user.mobile}</p>
      </div>

      <div className="rounded-lg bg-[#FAF8F7] px-3.5 py-1">
        <Row label="Name" value={user.name} />
        <Row label="Email" value={user.email} />
        <Row label="Shipping" value={formatAddressLine(ship)} />
        <Row
          label="Billing"
          value={
            user.billingSameAsShipping
              ? "Same as shipping"
              : formatAddressLine(bill)
          }
        />
        <Row
          label="GST"
          value={
            user.needsGstInvoice
              ? `${user.companyName} · ${user.gstin}`
              : "Retail invoice (no GSTIN)"
          }
        />
        {user.needsGstInvoice ? (
          <Row
            label="GST address"
            value={
              user.gstAddressSameAsBilling
                ? "Same as billing"
                : formatAddressLine(gstAddr)
            }
          />
        ) : null}
      </div>

      <button
        type="button"
        onClick={onEdit}
        className="w-full rounded-full bg-[#181049] py-3.5 text-sm font-medium text-white"
      >
        Edit details
      </button>
      <button
        type="button"
        onClick={onClose}
        className="w-full text-xs uppercase tracking-[0.14em] text-[#6B6B73]"
      >
        Close
      </button>
      {onLogout ? (
        <button
          type="button"
          onClick={onLogout}
          className="w-full border border-[#E0DCD9] py-3 text-xs uppercase tracking-[0.14em] text-[#9B1C2E]"
        >
          Logout
        </button>
      ) : null}
    </div>
  );
}
