"use client";

import type { ReactNode } from "react";

/**
 * The footer waits at the bottom of the screen, beneath the page, and is
 * uncovered in one piece as the page ends. Very short screens get a normal
 * footer, since it could not fit whole. Tabbing into it scrolls to the end,
 * so a focused link is never hidden under the page.
 */
export function FooterShell({ children }: { children: ReactNode }) {
  return (
    <footer
      onFocus={(e) => {
        if (!e.target.matches(":focus-visible")) return;
        const end = document.documentElement.scrollHeight;
        if (window.__lenis) window.__lenis.scrollTo(end, { immediate: true });
        else window.scrollTo(0, end);
      }}
      className="bg-midnight text-paper [@media(min-height:36rem)]:sticky [@media(min-height:36rem)]:bottom-0"
    >
      {children}
    </footer>
  );
}
