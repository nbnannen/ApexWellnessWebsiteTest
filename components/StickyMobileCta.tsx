"use client";

import { useEffect, useRef, useState } from "react";
import { primaryCtaLabel } from "@/lib/site";

/**
 * Appears once the visitor scrolls past the hero. Watches a sentinel
 * element placed at the end of the hero rather than tracking scroll
 * position directly, so it stays correct regardless of hero height.
 */
export function StickyMobileCta({ heroSentinelId }: { heroSentinelId: string }) {
  const [visible, setVisible] = useState(false);
  const observedRef = useRef(false);

  useEffect(() => {
    const target = document.getElementById(heroSentinelId);
    if (!target || observedRef.current) return;
    observedRef.current = true;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [heroSentinelId]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-stone/60 bg-paper/95 px-5 backdrop-blur transition-transform duration-200 sm:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!visible}
    >
      <a
        href="#offer"
        tabIndex={visible ? 0 : -1}
        className="flex min-h-14 items-center justify-center rounded-md bg-accent text-base font-semibold text-accent-text"
      >
        {primaryCtaLabel}
      </a>
    </div>
  );
}
