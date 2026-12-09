"use client";

import Link from "next/link";
import { useDisplayMode } from "@/components/layout/ModeProvider";
import { withMode } from "@/lib/display-mode";

/**
 * Pack actions above the sheet. Print always uses the A4 layout: in web mode the page is
 * switched to A4 for the print snapshot and switched back after the dialog closes.
 */
export default function PackToolbar({ links }: { links: { href: string; label: string }[] }) {
  const { mode } = useDisplayMode();

  function print() {
    const html = document.documentElement;
    const before = html.getAttribute("data-mode") ?? "web";
    html.setAttribute("data-mode", "a4");
    const restore = () => {
      html.setAttribute("data-mode", before);
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()));
  }

  return (
    <div className="print:hidden flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={print}
        className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-alt"
      >
        Print (A4)
      </button>
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href.startsWith("/") && !l.href.endsWith(".pdf") ? withMode(l.href, mode) : l.href}
          className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-alt"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}
