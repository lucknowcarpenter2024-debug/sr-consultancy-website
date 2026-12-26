"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Icon } from "./Icon";

export function LogoMark({ className = "" }: { className?: string }) {
  // Shows just the SR mark from the full square logo.
  return (
    <span
      role="img"
      aria-label={`${site.name} logo`}
      className={`block h-10 w-[84px] bg-no-repeat ${className}`}
      style={{ backgroundImage: "url(/images/logo.webp)", backgroundSize: "89px 89px", backgroundPosition: "-2px -12px" }}
    />
  );
}

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setSub(false); }, [pathname]);

  const dark = !solid && !open;
  const linkCls = (href: string) =>
    `relative text-[15px] transition-colors after:absolute after:left-0 after:-bottom-1.5 after:h-0.5 after:bg-brand after:transition-all ${
      pathname.startsWith(href) ? "after:w-full" : "after:w-0 hover:after:w-full"
    } ${dark ? "text-white" : "text-ink"}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${dark ? "" : "bg-white/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur"}`}>
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-xl bg-white py-1.5 pl-2 pr-3.5">
          <LogoMark />
          <span className="flex flex-col leading-tight">
            <b className="text-[17px] text-navy">{site.name}</b>
            <small className="hidden text-[10.5px] italic text-slate-500 sm:block">{site.tagline}</small>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) =>
            n.children ? (
              <div key={n.href} className="group relative">
                <Link href={n.href} className={`${linkCls(n.href)} inline-flex items-center gap-1`}>
                  {n.label} <Icon name="down" className="size-4" />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="rounded-2xl border border-line bg-white p-2 shadow-xl">
                    {n.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-xl px-4 py-2.5 text-[14.5px] text-ink hover:bg-navy-50 hover:text-navy">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={n.href} href={n.href} className={linkCls(n.href)}>{n.label}</Link>
            ),
          )}
          <Link href="/contact/" className="btn btn-brand !px-5 !py-2.5">Get a quote</Link>
        </nav>

        <button className="grid size-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="flex w-6 flex-col gap-[5px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className={`block h-0.5 w-6 transition-all ${dark ? "bg-white" : "bg-navy"} ${open && i === 1 ? "opacity-0" : ""} ${open && i === 0 ? "translate-y-[7px] rotate-45" : ""} ${open && i === 2 ? "-translate-y-[7px] -rotate-45" : ""}`} />
            ))}
          </span>
        </button>
      </div>

      <div className={`overflow-y-auto bg-white transition-all duration-300 lg:hidden ${open ? "max-h-[calc(100vh-76px)] border-t border-line" : "max-h-0"}`}>
        <div className="wrap flex flex-col py-4">
          {nav.map((n) => (
            <div key={n.href} className="border-b border-line/70">
              {n.children ? (
                <>
                  <button onClick={() => setSub(!sub)} className="flex w-full items-center justify-between py-3.5 text-left text-[16px]">
                    {n.label} <Icon name="down" className={`size-5 transition-transform ${sub ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`overflow-hidden transition-all ${sub ? "max-h-96 pb-3" : "max-h-0"}`}>
                    {n.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block py-2 pl-4 text-[15px] text-slate-700">{c.label}</Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link href={n.href} className="block py-3.5 text-[16px]">{n.label}</Link>
              )}
            </div>
          ))}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a href={site.phoneHref} className="btn btn-line">Call</a>
            <Link href="/contact/" className="btn btn-brand">Get a quote</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
