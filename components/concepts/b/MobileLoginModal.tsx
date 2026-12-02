"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { FormEvent, useEffect, useId, useState } from "react";
import { brand } from "@/lib/brand";
import { ProfileAddressForm } from "./ProfileAddressForm";
import { ProfileSummary } from "./ProfileSummary";
import {
  createMinimalUser,
  isProfileComplete,
  type AuthUser,
} from "./useAuthSession";

const DEMO_OTP = "123456";

const SLIDES = [
  {
    src: "/references/heroes/mobile/mobile-silver-bracelets.jpg",
    caption: "Silver, crafted to be your favorite.",
  },
  {
    src: "/references/heroes/mobile/mobile-banner-2.jpg",
    caption: "Handcrafted for the sacred home.",
  },
  {
    src: "/references/heroes/mobile/mobile-banner-1.jpg",
    caption: "Thoughtful gifts in fine silver.",
  },
  {
    src: "/references/heroes/mobile/mobile-silver-rings.jpg",
    caption: "Heirloom pieces, quietly made.",
  },
];

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
  /** Open directly on profile edit when already logged in */
  mode?: "login" | "profile";
  existingUser?: AuthUser | null;
  onLogout?: () => void;
};

/** OTP login (profile optional) · profile/address at checkout or Profile */
export function MobileLoginModal({
  open,
  onClose,
  onSuccess,
  mode = "login",
  existingUser = null,
  onLogout,
}: Props) {
  const titleId = useId();
  const [slide, setSlide] = useState(0);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp" | "profile">("phone");
  const [offers, setOffers] = useState(true);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [pendingMobile, setPendingMobile] = useState("");
  const [profileEditing, setProfileEditing] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSlide(0);
    setOtp("");
    setError("");
    setSending(false);
    setOffers(true);
    setProfileEditing(false);
    if (mode === "profile" && existingUser) {
      setStep("profile");
      setPendingMobile(existingUser.mobile);
      setMobile(existingUser.mobile);
      // Incomplete profiles open in edit; complete ones show summary
      setProfileEditing(!isProfileComplete(existingUser));
      return;
    }
    setMobile("");
    setPendingMobile("");
    setStep("phone");
  }, [open, mode, existingUser]);

  useEffect(() => {
    if (!open || step !== "phone") return;
    const id = window.setInterval(() => {
      setSlide((s) => (s + 1) % SLIDES.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [open, step]);

  if (!open) return null;

  async function continuePhone(e: FormEvent) {
    e.preventDefault();
    setError("");
    const digits = mobile.replace(/\D/g, "");
    if (digits.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setSending(true);
    await new Promise((r) => window.setTimeout(r, 500));
    setSending(false);
    setPendingMobile(digits);
    setStep("otp");
  }

  function verifyOtp(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (otp.trim() !== DEMO_OTP) {
      setError(`Invalid OTP. Preview code is ${DEMO_OTP}.`);
      return;
    }
    // Login with mobile only - shipping/billing/GST can wait until checkout
    onSuccess(createMinimalUser(pendingMobile));
  }

  const heading =
    step === "phone"
      ? "Login/Signup"
      : step === "otp"
        ? "Verify OTP"
        : mode === "profile"
          ? "Update profile"
          : "Profile & address";

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/45 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className="relative mx-auto max-h-[min(90dvh,40rem)] w-full max-w-[22rem] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-2xl [-ms-overflow-style:none] [scrollbar-width:none] sm:max-w-sm [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 z-[91] flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#181049] shadow-md ring-1 ring-[#E8E4E2]"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="px-6 pb-2 pt-5 text-center">
          <Image
            src={brand.logos.indigo}
            alt="Nithyam"
            width={200}
            height={60}
            className="mx-auto h-9 w-auto object-contain sm:h-10"
          />
          <h2
            id={titleId}
            className="mt-4 text-xl font-semibold tracking-tight text-[#181049]"
          >
            {heading}
          </h2>
        </div>

        {step === "phone" ? (
          <>
            <div className="relative mx-6 mt-3 aspect-[16/10] overflow-hidden rounded-xl bg-[#F3F1F2]">
              {SLIDES.map((item, i) => (
                <div
                  key={item.src}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    i === slide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="360px"
                    priority={i === 0}
                  />
                </div>
              ))}
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setSlide((s) => (s - 1 + SLIDES.length) % SLIDES.length)
                }
                className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#181049]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.25} />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlide((s) => (s + 1) % SLIDES.length)}
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#181049]"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.25} />
              </button>
            </div>
            <div className="mt-3 flex justify-center gap-1.5">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setSlide(i)}
                  className={`h-1.5 w-1.5 rounded-full ${
                    i === slide ? "bg-[#181049]" : "bg-[#D0D0D6]"
                  }`}
                />
              ))}
            </div>
            <p className="mt-3 px-8 text-center text-xs leading-5 text-[#6B6B73]">
              {SLIDES[slide].caption}
            </p>

            <form className="space-y-4 px-6 pb-6 pt-5" onSubmit={continuePhone}>
              <label className="flex items-center gap-2 rounded-full border border-[#E0DCD9] bg-white px-3 py-2.5">
                <span className="inline-flex shrink-0 items-center gap-1.5 border-r border-[#E8E4E2] pr-2.5 text-sm text-[#181049]">
                  <span aria-hidden className="text-base leading-none">
                    🇮🇳
                  </span>
                  +91
                </span>
                <input
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="Mobile number"
                  value={mobile}
                  onChange={(e) =>
                    setMobile(e.target.value.replace(/[^\d]/g, "").slice(0, 10))
                  }
                  className="w-full bg-transparent text-sm text-[#181049] outline-none placeholder:text-[#9A9AA3]"
                  aria-label="Mobile number"
                />
              </label>

              {error ? (
                <p className="text-center text-sm text-[#9B1C2E]">{error}</p>
              ) : null}

              <button
                type="submit"
                disabled={sending}
                className="w-full rounded-full bg-[#181049] py-3.5 text-sm font-medium text-white disabled:opacity-60"
              >
                {sending ? "Sending OTP…" : "Continue"}
              </button>

              <label className="flex items-start gap-2 px-1 text-xs leading-5 text-[#6B6B73]">
                <input
                  type="checkbox"
                  checked={offers}
                  onChange={(e) => setOffers(e.target.checked)}
                  className="mt-0.5"
                />
                Keep me posted about sales and offers.
              </label>

              <p className="px-1 text-center text-[11px] leading-5 text-[#9A9AA3]">
                By continuing, you agree to our{" "}
                <span className="underline">Terms</span> &{" "}
                <span className="underline">Privacy Policy</span>
              </p>
            </form>
          </>
        ) : null}

        {step === "otp" ? (
          <form className="space-y-4 px-6 pb-8 pt-4" onSubmit={verifyOtp}>
            <p className="text-center text-sm text-[#5A5A63]">
              OTP sent to +91 {pendingMobile}. Preview code{" "}
              <span className="font-medium text-[#181049]">{DEMO_OTP}</span>
            </p>
            <input
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/[^\d]/g, "").slice(0, 6))
              }
              className="w-full rounded-full border border-[#E0DCD9] px-4 py-3 text-center text-lg tracking-[0.35em] text-[#181049] outline-none focus:border-[#181049]"
              aria-label="OTP"
            />
            {error ? (
              <p className="text-center text-sm text-[#9B1C2E]">{error}</p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded-full bg-[#181049] py-3.5 text-sm font-medium text-white"
            >
              Verify & continue
            </button>
            <button
              type="button"
              onClick={() => {
                setStep("phone");
                setOtp("");
                setError("");
              }}
              className="w-full text-xs uppercase tracking-[0.14em] text-[#6B6B73]"
            >
              Change number
            </button>
          </form>
        ) : null}

        {step === "profile" ? (
          mode === "profile" &&
          existingUser &&
          isProfileComplete(existingUser) &&
          !profileEditing ? (
            <ProfileSummary
              user={existingUser}
              onEdit={() => setProfileEditing(true)}
              onClose={onClose}
              onLogout={
                onLogout
                  ? () => {
                      onLogout();
                      onClose();
                    }
                  : undefined
              }
            />
          ) : (
            <ProfileAddressForm
              key={`${pendingMobile || existingUser?.mobile || ""}-${mode}-${profileEditing}`}
              mobile={pendingMobile || existingUser?.mobile || ""}
              initial={existingUser ?? undefined}
              title={
                profileEditing || (mode === "profile" && isProfileComplete(existingUser))
                  ? "Edit shipping, billing & GST"
                  : "Save address for checkout"
              }
              submitLabel="Save profile"
              onSubmit={(user) => {
                if (!isProfileComplete(user)) return;
                onSuccess(user);
                setProfileEditing(false);
              }}
              cancelLabel={
                isProfileComplete(existingUser) && profileEditing
                  ? "Cancel"
                  : "Skip for now"
              }
              onCancel={
                mode === "profile"
                  ? () => {
                      if (isProfileComplete(existingUser) && profileEditing) {
                        setProfileEditing(false);
                      } else {
                        onClose();
                      }
                    }
                  : onClose
              }
              onLogout={
                onLogout
                  ? () => {
                      onLogout();
                      onClose();
                    }
                  : undefined
              }
            />
          )
        ) : null}
      </div>
    </div>
  );
}
