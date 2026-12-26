"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Reveal-on-scroll for `.rv` and parallax for `[data-px]`, re-wired on every page change. */
export function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll<HTMLElement>(".rv:not(.in)").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-px]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduce) return;
      const vh = window.innerHeight;
      for (const el of els) {
        const host = el.parentElement;
        if (!host) continue;
        const r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const off = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.px || "0");
        el.style.transform = `translate3d(0,${(-off).toFixed(1)}px,0)`;
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
