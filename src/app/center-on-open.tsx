"use client";

import type { MouseEvent, ReactNode } from "react";

/** Longer than the open/close transition in globals.css, so the layout settles first. */
const GLIDE_MS = 480;
/** Space kept above a project that is too tall to centre. */
const EDGE = 16;

const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * Opening a project glides it to the middle of the screen, so its content is
 * visible without scrolling. A project taller than the screen lines up with the
 * top instead. The position is corrected on every frame because the project
 * that closes at the same time changes the height of the page.
 */
export function CenterOnOpen({ children }: { children: ReactNode }) {
  function glide(event: MouseEvent) {
    const row = (event.target as Element).closest("summary");
    const project = row?.closest("details");
    // This runs before the browser toggles the row, so "open" means it is closing.
    if (!row || !project || project.open) return;

    const from = row.getBoundingClientRect().top;
    const start = performance.now();
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : GLIDE_MS;

    const release = new AbortController();
    const stop = () => release.abort();
    // Scrolling by hand always wins.
    for (const type of ["wheel", "touchmove", "keydown"]) {
      addEventListener(type, stop, { passive: true, signal: release.signal });
    }

    const step = () => {
      if (release.signal.aborted) return;

      const header = document.querySelector("header");
      const covered =
        header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0;
      const panel = row.nextElementSibling as HTMLElement | null;
      const height = row.offsetHeight + (panel?.offsetHeight ?? 0);
      const free = innerHeight - covered - height;
      const to = covered + Math.max(EDGE, free / 2);

      const progress = duration ? Math.min(1, (performance.now() - start) / duration) : 1;
      const wanted = from + (to - from) * easeOut(progress);
      const off = row.getBoundingClientRect().top - wanted;
      if (Math.abs(off) >= 0.5) scrollBy({ top: off, behavior: "instant" });

      if (progress < 1) requestAnimationFrame(step);
      else stop();
    };
    requestAnimationFrame(step);
  }

  return <div onClick={glide}>{children}</div>;
}
