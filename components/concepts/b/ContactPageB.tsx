"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { brand } from "@/lib/brand";
import { whatsappEnquiryUrl } from "@/lib/products";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { Reveal } from "@/components/shared/Reveal";

type Props = {
  crumbs: BreadcrumbItem[];
};

const field =
  "mt-2 w-full border-0 border-b border-[#E0DCD9] bg-transparent px-0 py-3 text-sm text-[#181049] outline-none transition placeholder:text-[#9A9AA3] focus:border-[#181049]";

/** Modern contact - split info + underline form, brand navy (no loud green) */
export function ContactPageB({ crumbs }: Props) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
    window.setTimeout(() => setSent(false), 2800);
  }

  return (
    <section className="bg-[#FAF8F7] pb-[var(--space-section)] pt-6 sm:pt-8">
      <div className="shell">
        <Breadcrumbs items={crumbs} tone="light" />

        <div className="mt-8 grid items-start gap-10 lg:mt-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 xl:gap-20">
          <Reveal className="max-w-md">
            <p className="font-[family-name:var(--font-cinzel)] text-[10px] uppercase tracking-[0.28em] text-[#302850]">
              Get in touch
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-baskerville)] text-[length:var(--type-display)] leading-[1.08] text-[#181049]">
              We’d love to hear from you.
            </h1>
            <p className="mt-4 text-[length:var(--type-body)] leading-7 text-[#5A5A63]">
              Questions on purity, gifting, or a virtual look at a piece - our
              team replies with care.
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#181049]"
                  strokeWidth={1.4}
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                    Studio
                  </p>
                  <p className="mt-1 text-sm text-[#181049]">
                    {brand.placeholders.city}
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#181049]"
                  strokeWidth={1.4}
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                    Email
                  </p>
                  <a
                    href={`mailto:${brand.placeholders.email}`}
                    className="mt-1 block text-sm text-[#181049] transition hover:underline"
                  >
                    {brand.placeholders.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#181049]"
                  strokeWidth={1.4}
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                    Phone
                  </p>
                  <p className="mt-1 text-sm text-[#181049]">
                    {brand.placeholders.phone}
                  </p>
                </div>
              </li>
            </ul>

            <a
              href={whatsappEnquiryUrl()}
              target="_blank"
              rel="noreferrer"
              className="anim-cta mt-10 inline-flex items-center gap-2 border border-[#181049] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#181049] transition hover:bg-[#181049] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.4} />
              Chat on WhatsApp
            </a>
            <p className="mt-3 text-[11px] text-[#9A9AA3]">
              {brand.placeholders.whatsappDisplay}
            </p>
          </Reveal>

          <Reveal delay={90} className="w-full max-w-xl lg:ml-auto lg:max-w-none">
            <div className="border border-[#E8E4E2] bg-white p-6 sm:p-8 md:p-10">
              <p className="font-[family-name:var(--font-cinzel)] text-[10px] uppercase tracking-[0.2em] text-[#302850]">
                Message
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-baskerville)] text-2xl text-[#181049] sm:text-3xl">
                Send a note
              </h2>

              <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                  Name
                  <input
                    className={field}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    aria-label="Your name"
                  />
                </label>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                  Email
                  <input
                    type="email"
                    className={field}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    aria-label="Email address"
                  />
                </label>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-[#9A9AA3]">
                  Message
                  <textarea
                    className={`${field} min-h-28 resize-y`}
                    placeholder="How can we help?"
                    required
                    aria-label="Your message"
                  />
                </label>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="anim-cta w-full bg-[#181049] px-8 py-3.5 text-xs uppercase tracking-[0.16em] text-white hover:bg-[#120B36] sm:w-auto"
                  >
                    {sent ? "Message sent" : "Send message"}
                  </button>
                  <p className="text-[11px] leading-4 text-[#9A9AA3] sm:max-w-[14rem]">
                    Preview only - replies aren’t live yet.
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
