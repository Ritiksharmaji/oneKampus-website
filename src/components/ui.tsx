import Link from "next/link";
import clsx from "clsx";
import { reveal } from "@/lib/motion";

type Variant = "primary" | "dark" | "outline" | "ghost" | "sun" | "glass";

const variants: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-lg shadow-brand-600/25 hover:shadow-brand-600/40",
  sun: "bg-sun-400 text-ink-950 hover:bg-sun-300 shadow-lg shadow-sun-500/25",
  glass: "border border-white/20 bg-white/5 text-white backdrop-blur hover:border-white/40 hover:bg-white/10",
  dark: "bg-ink-950 text-white hover:bg-ink-800",
  outline: "border border-ink-200 bg-paper-0 text-ink-900 hover:border-ink-300 hover:bg-paper-100",
  ghost: "text-ink-700 hover:bg-ink-50 hover:text-ink-950",
};

export function buttonClass(variant: Variant = "primary", size: "md" | "lg" | "sm" = "md") {
  return clsx(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    size === "lg" && "px-6 py-3 text-base",
    size === "md" && "px-5 py-2.5 text-sm",
    size === "sm" && "px-3.5 py-1.5 text-sm",
    variants[variant],
  );
}

export function ButtonLink({
  href, children, variant = "primary", size = "md", className,
}: { href: string; children: React.ReactNode; variant?: Variant; size?: "md" | "lg" | "sm"; className?: string }) {
  return (
    <Link href={href} className={clsx(buttonClass(variant, size), className)}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow, title, highlight, intro, center, dark, action,
}: {
  eyebrow?: string; title: string; highlight?: string; intro?: string; center?: boolean; dark?: boolean;
  action?: { href: string; label: string };
}) {
  // `highlight` is a word or phrase inside `title` that gets the saffron marker.
  const at = highlight ? title.indexOf(highlight) : -1;
  const heading = at < 0 ? title : (
    <>
      {title.slice(0, at)}
      <span className={dark ? "text-sun-300" : "relative z-0 whitespace-nowrap"}>
        {!dark && <span aria-hidden className="absolute inset-x-[-0.12em] bottom-[0.08em] -z-10 h-[0.38em] rounded-sm bg-sun-300/80" />}
        {highlight}
      </span>
      {title.slice(at + highlight!.length)}
    </>
  );
  return (
    <div {...reveal()} className={clsx("flex flex-col gap-6", center ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between")}>
      <div className={clsx("max-w-2xl", center && "mx-auto")}>
        {eyebrow && <p className={clsx("eyebrow", dark && "!text-sun-300")}>{eyebrow}</p>}
        <h2 className={clsx("mt-3 text-3xl font-bold sm:text-[2.6rem] sm:leading-[1.12]", dark && "!text-white")}>{heading}</h2>
        {intro && <p className={clsx("mt-4 text-lg", dark ? "text-ink-300" : "text-ink-600")}>{intro}</p>}
      </div>
      {action && (
        <ButtonLink href={action.href} variant={dark ? "glass" : "outline"} className="shrink-0 self-start sm:self-end">
          {action.label}
          <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </ButtonLink>
      )}
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro, children }: {
  eyebrow?: string; title: string; intro?: string; children?: React.ReactNode;
}) {
  return (
    <section className="bg-midnight relative overflow-hidden text-white">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="container-x relative pb-16 pt-32 sm:pb-24 sm:pt-40">
        {eyebrow && <p className="eyebrow enter !text-sun-300">{eyebrow}</p>}
        <h1 className="enter mt-3 max-w-3xl text-4xl font-semibold !text-white sm:text-5xl" style={{ "--d": "80ms" } as React.CSSProperties}>{title}</h1>
        {intro && <p className="enter mt-5 max-w-2xl text-lg text-ink-300" style={{ "--d": "160ms" } as React.CSSProperties}>{intro}</p>}
        {children && <div className="enter" style={{ "--d": "240ms" } as React.CSSProperties}>{children}</div>}
      </div>
    </section>
  );
}

export function Badge({ children, tone = "brand" }: { children: React.ReactNode; tone?: "brand" | "ink" | "mint" | "amber" }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        tone === "brand" && "bg-brand-100 text-brand-700",
        tone === "ink" && "bg-ink-100 text-ink-700",
        tone === "mint" && "bg-mint-100 text-mint-700",
        tone === "amber" && "bg-amber-100 text-amber-700",
      )}
    >
      {children}
    </span>
  );
}
