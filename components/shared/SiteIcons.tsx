"use client";

import { Search, ShoppingBag, UserRound } from "lucide-react";
import { DesignSwitcher } from "@/components/preview/DesignSwitcher";

type Props = {
  className?: string;
  tone?: "light" | "dark";
  showDesignSwitcher?: boolean;
  /** Tighter icon hits for mobile header */
  compact?: boolean;
  bagCount?: number;
  onBagClick?: () => void;
  onSearchClick?: () => void;
  onAccountClick?: () => void;
  /** e.g. Login / Profile / Complete profile */
  accountLabel?: string;
  accountActive?: boolean;
  /** Soft pulse when profile details still mandatory */
  accountNeedsAttention?: boolean;
};

/**
 * Market-standard header tools (L→R): Search · Account · Bag
 * Sleek icon cluster; bag count + account state for clarity.
 */
export function BagSearchIcons({
  className = "",
  tone = "light",
  showDesignSwitcher = true,
  compact = false,
  bagCount = 0,
  onBagClick,
  onSearchClick,
  onAccountClick,
  accountLabel = "Account",
  accountActive = false,
  accountNeedsAttention = false,
}: Props) {
  const colour = tone === "dark" ? "text-white" : "text-[#181049]";
  const hit = compact
    ? "h-7 w-7"
    : "h-9 w-9 sm:h-10 sm:w-10";
  const icon = compact ? "h-4 w-4" : "h-[18px] w-[18px] sm:h-5 sm:w-5";
  const hover =
    tone === "dark"
      ? "hover:bg-white/10 hover:text-white"
      : "hover:bg-[rgba(24,16,73,0.06)] hover:text-[#181049]";

  const bagLabel =
    bagCount > 0
      ? `Shopping bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`
      : "Shopping bag, empty";

  return (
    <div
      className={`flex items-center ${compact ? "gap-0.5" : "gap-0.5 sm:gap-1"} ${colour} ${className}`}
    >
      <button
        type="button"
        aria-label="Search"
        title="Search"
        onClick={onSearchClick}
        className={`inline-flex ${hit} items-center justify-center rounded-full transition ${hover}`}
      >
        <Search className={icon} strokeWidth={1.4} />
      </button>

      {onAccountClick ? (
        <button
          type="button"
          aria-label={accountLabel}
          title={accountLabel}
          onClick={onAccountClick}
          className={`relative inline-flex ${hit} items-center justify-center rounded-full transition ${hover} ${
            accountActive ? "ring-1 ring-current/25" : ""
          }`}
        >
          <UserRound className={icon} strokeWidth={1.4} />
          {accountNeedsAttention ? (
            <span
              className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#9B1C2E]"
              aria-hidden
            />
          ) : accountActive ? (
            <span
              className={`absolute right-1 top-1 h-1.5 w-1.5 rounded-full ${
                tone === "dark" ? "bg-[#C0C0C8]" : "bg-[#302850]"
              }`}
              aria-hidden
            />
          ) : null}
        </button>
      ) : null}

      <button
        type="button"
        aria-label={bagLabel}
        title={bagCount > 0 ? `Bag (${bagCount})` : "Bag"}
        onClick={onBagClick}
        className={`relative inline-flex ${hit} items-center justify-center rounded-full transition ${hover}`}
      >
        <ShoppingBag className={icon} strokeWidth={1.4} />
        <span
          className={`absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-medium leading-none tabular-nums ${
            bagCount > 0
              ? tone === "dark"
                ? "bg-white text-[#181049]"
                : "bg-[#181049] text-white"
              : tone === "dark"
                ? "bg-white/20 text-white/80"
                : "bg-[#E8E4E2] text-[#6B6B73]"
          }`}
        >
          {bagCount > 99 ? "99+" : bagCount}
        </span>
      </button>

      {showDesignSwitcher ? (
        <div className={compact ? "ml-0.5" : "ml-1 border-l border-current/10 pl-1"}>
          <DesignSwitcher tone={tone} />
        </div>
      ) : null}
    </div>
  );
}
