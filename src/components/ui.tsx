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
  const heading = <Highlighted title={title} highlight={highlight} dark={dark} />;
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

/** Highlights `highlight` inside `title`: saffron text on dark backgrounds, a saffron marker on light ones. */
export function Highlighted({ title, highlight, dark }: { title: string; highlight?: string; dark?: boolean }) {
  const at = highlight ? title.indexOf(highlight) : -1;
  if (at < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, at)}
      <span className={dark ? "text-gradient" : "relative z-0 whitespace-nowrap"}>
        {!dark && <span aria-hidden className="absolute inset-x-[-0.12em] bottom-[0.08em] -z-10 h-[0.38em] rounded-sm bg-sun-300/80" />}
        {highlight}
      </span>
      {title.slice(at + highlight!.length)}
    </>
  );
}

/** Page hero: dark navy with grid texture, matching the homepage. */
export function PageHeader({ eyebrow, title, highlight, intro, children, aside }: {
  eyebrow?: string; title: string; highlight?: string; intro?: string; children?: React.ReactNode; aside?: React.ReactNode;
}) {
  return (
    <section className="bg-midnight relative overflow-hidden text-white">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="drift pointer-events-none absolute -right-32 top-16 size-[26rem] rounded-full bg-brand-500/25 blur-3xl" />
      <div className={clsx("container-x relative grid items-center gap-12 pb-20 pt-32 sm:pb-24 sm:pt-40 lg:min-h-[32rem]", aside && "lg:grid-cols-[1.25fr_1fr]")}>
        <div>
          {eyebrow && <p className="eyebrow enter !text-sun-300">{eyebrow}</p>}
          <h1 className="enter mt-4 max-w-3xl text-4xl font-bold leading-[1.08] !text-white sm:text-6xl" style={{ "--d": "80ms" } as React.CSSProperties}>
            <Highlighted title={title} highlight={highlight} dark />
          </h1>
          {intro && <p className="enter mt-6 max-w-2xl text-lg text-ink-300 sm:text-xl" style={{ "--d": "160ms" } as React.CSSProperties}>{intro}</p>}
          {children && <div className="enter" style={{ "--d": "240ms" } as React.CSSProperties}>{children}</div>}
        </div>
        {aside && <div className="enter" style={{ "--d": "200ms" } as React.CSSProperties}>{aside}</div>}
      </div>
    </section>
  );
}

/**
 * A full-width page section. `dark` = navy with grid texture (like the homepage's dark panels);
 * `fill` = at least one screen tall on laptops, content centred.
 */
export function Panel({ dark, tint, fill, id, className, children }: {
  dark?: boolean; tint?: boolean; fill?: boolean; id?: string; className?: string; children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={clsx(
        "relative flex flex-col justify-center py-20 sm:py-24",
        fill && "lg:min-h-[calc(100svh-4rem)] lg:py-16",
        dark && "bg-midnight overflow-hidden text-white",
        tint && "bg-paper-100",
        className,
      )}
    >
      {dark && <div className="bg-grid pointer-events-none absolute inset-0" />}
      <div className="container-x relative">{children}</div>
    </section>
  );
}

/** Dark navy card used beside forms (contact, demo, partners): a title and a list of points. */
export function InfoCard({ title, items, footer }: {
  title: string;
  items: { icon: React.ComponentType<{ className?: string }>; title: string; text?: React.ReactNode }[];
  footer?: React.ReactNode;
}) {
  return (
    <div className="bg-midnight relative h-full overflow-hidden rounded-[1.5rem] p-7 text-white shadow-2xl shadow-ink-950/20 sm:p-9">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative">
        <h2 className="text-2xl font-bold !text-white">{title}</h2>
        <ul className="mt-7 space-y-6">
          {items.map((b) => (
            <li key={b.title} className="flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-900/50">
                <b.icon className="size-5" />
              </span>
              <div>
                <p className="font-semibold text-white">{b.title}</p>
                {b.text && <div className="mt-1 text-sm text-ink-300">{b.text}</div>}
              </div>
            </li>
          ))}
        </ul>
        {footer && <div className="mt-8 border-t border-white/10 pt-6">{footer}</div>}
      </div>
    </div>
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
