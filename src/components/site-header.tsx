"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import clsx from "clsx";
import { mainNav } from "@/lib/site";
import { buttonClass } from "@/components/ui";
import { useQuoteBasket } from "@/components/quote-basket";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const { items, ready } = useQuoteBasket();
  const count = ready ? items.length : 0;

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  // Every page opens with a dark hero except a store product page. Over the hero the header is
  // transparent with light text; once you scroll it turns solid.
  const lightTop = /^\/store\/(?!category\/)[^/]+$/.test(pathname);
  // The header is always dark navy (like the heroes), so it reads the same on every section.
  const dark = true;

  return (
    <>
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300",
        "border-white/10 backdrop-blur-md",
        scrolled ? "bg-ink-950/95 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]" : "bg-ink-950/70",
      )}
    >
      <div className="container-x flex h-16 items-center gap-6">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo light={dark} />
        </Link>

        <nav className="hidden flex-1 items-center gap-1 lg:flex" aria-label="Main">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "rounded-full px-3.5 py-2 text-sm font-medium transition",
                dark
                  ? isActive(item.href) ? "bg-white/15 text-white" : "text-ink-200 hover:bg-white/10 hover:text-white"
                  : isActive(item.href) ? "bg-ink-950 text-white" : "text-ink-700 hover:bg-ink-50 hover:text-ink-950",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/quote"
            className={clsx("relative inline-grid size-10 place-items-center rounded-full", dark ? "text-white hover:bg-white/10" : "text-ink-800 hover:bg-ink-50")}
            aria-label={`Quote basket, ${count} item${count === 1 ? "" : "s"}`}
          >
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-brand-500 px-1 text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <span className="hidden sm:block">
            <Link href="/book-demo" className={buttonClass(dark ? "sun" : "primary", "sm")}>Book a demo</Link>
          </span>
          <button
            type="button"
            className={clsx("inline-grid size-10 place-items-center rounded-full lg:hidden", dark ? "text-white hover:bg-white/10" : "text-ink-800 hover:bg-ink-50")}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-ink-950 lg:hidden" aria-label="Mobile">
          <div className="container-x flex flex-col py-3">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "rounded-xl px-3 py-3 text-base font-medium",
                  isActive(item.href) ? "bg-white/10 text-white" : "text-ink-200",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/book-demo" onClick={() => setOpen(false)} className={clsx(buttonClass("sun"), "mt-2")}>
              Book a demo
            </Link>
          </div>
        </nav>
      )}
    </header>
    {lightTop && <div className="h-16" aria-hidden />}
    </>
  );
}
