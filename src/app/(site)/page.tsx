import Link from "next/link";
import { ArrowRight, Boxes, CheckCircle2, ClipboardList, Laptop, PackageCheck, Quote, Sparkles, Wrench, Zap } from "lucide-react";
import {
  getCategories, getFeaturedProducts, getServices, getSettings, getSolutions, getTestimonials,
  type StoreProduct,
} from "@/lib/content";
import { ProductCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { Icon, SolutionIcon } from "@/components/icon";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { JsonLd } from "@/components/json-ld";
import { reveal } from "@/lib/motion";
import { imageSrc, siteUrl } from "@/lib/site";

// Each homepage section is a full-screen panel on laptops and desktops (like a slide).
const panel = "flex flex-col justify-center py-20 lg:min-h-[calc(100svh-4rem)] lg:py-16";

const enter = (i: number) => ({ className: "enter", style: { "--d": `${i * 90}ms` } as React.CSSProperties });

export default async function HomePage() {
  const [settings, solutions, categories, featured, services, testimonials] = await Promise.all([
    getSettings(), getSolutions(), getCategories(), getFeaturedProducts(), getServices(), getTestimonials(),
  ]);
  // The last sentence of the headline (e.g. "One partner.") is highlighted.
  const m = /^(.*[.!?])\s+(\S[^.!?]*[.!?]?)$/.exec(settings.heroTitle.trim());
  const [heroLead, heroTail] = m ? [m[1], m[2]] : [settings.heroTitle, ""];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: settings.companyName,
          url: siteUrl,
          logo: `${siteUrl}/brand/onekampus-icon.svg`,
          email: settings.email,
          telephone: settings.phone,
          sameAs: settings.social.map((s) => s.url),
        }}
      />

      {/* Hero */}
      <section className="bg-midnight relative overflow-hidden text-white">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="drift pointer-events-none absolute -right-32 top-24 size-[30rem] rounded-full bg-brand-500/25 blur-3xl" />
        <div className="container-x relative grid items-center gap-14 pb-40 pt-32 sm:pt-40 lg:grid-cols-[1.1fr_1fr] lg:pb-48">
          <div>
            <p {...enter(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-brand-100 backdrop-blur">
                <Sparkles className="size-3.5 text-sun-300" /> Software · Supplies · Services
              </span>
            </p>
            <h1 {...enter(1)} className="enter mt-6 text-[2.6rem] font-bold leading-[1.05] !text-white sm:text-6xl xl:text-7xl">
              {heroLead}
              {heroTail && <> <span className="text-gradient">{heroTail}</span></>}
            </h1>
            <p {...enter(2)} className="enter mt-6 max-w-xl text-lg text-ink-300 sm:text-xl">{settings.heroSubtitle}</p>
            <div {...enter(3)} className="enter mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/book-demo" size="lg" variant="sun">Book a free demo</ButtonLink>
              <ButtonLink href="/store" size="lg" variant="glass">
                Get a supplies quote <ArrowRight className="size-4" />
              </ButtonLink>
            </div>
            <ul {...enter(4)} className="enter mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-300">
              {["One login for every product", "Printed with your logo", "Delivered to your campus"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-sun-300" /> {t}</li>
              ))}
            </ul>
          </div>

          <HeroCollage solutions={solutions} products={featured} />
        </div>
      </section>

      {/* Stats — on a white strip right under the hero */}
      <section className="relative z-10 -mt-20">
        <div className="container-x">
          <dl {...reveal()} className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-ink-100 shadow-2xl shadow-ink-950/15 ring-1 ring-ink-100 lg:grid-cols-4">
            {settings.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end bg-paper-0 px-6 py-7 sm:px-8">
                <dt className="mt-1.5 text-sm text-ink-600">{s.label}</dt>
                <dd className="text-gradient-dark font-display text-3xl font-bold whitespace-nowrap xl:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 1 · What we do (light) */}
      <section className={panel}>
        <div className="container-x">
          <SectionHeading
            eyebrow="What we do"
            title="One partner for your whole campus"
            highlight="whole campus"
            intro="Most institutes juggle a software vendor, a printer, a uniform supplier and a stationery shop. With oneKampus it's one call."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Laptop, n: "01", title: "Software", text: "Run the institute, teach online, conduct exams and hire staff — one login, web and mobile.", href: "/solutions", cta: "See the software", tile: "from-brand-500 to-brand-700 shadow-brand-600/30" },
              { icon: Boxes, n: "02", title: "Kampus Store", text: "Notebooks, uniforms, stationery, ID cards and diaries — printed with your name and logo.", href: "/store", cta: "Browse the store", tile: "from-sun-300 to-sun-500 shadow-sun-500/30" },
              { icon: Wrench, n: "03", title: "Services", text: "Setup, data migration, training, printing and smart-classroom infrastructure.", href: "/services", cta: "See services", tile: "from-mint-500 to-mint-700 shadow-mint-500/30" },
            ].map((p, i) => (
              <div key={p.title} {...reveal(i)}>
                <Link href={p.href} className="card group relative flex h-full flex-col overflow-hidden p-8 transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-2xl hover:shadow-ink-950/10">
                  <span className="absolute right-6 top-5 font-display text-6xl font-bold text-ink-100 transition group-hover:text-brand-100">{p.n}</span>
                  <span className={`relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-300 group-hover:-rotate-3 group-hover:scale-110 ${p.tile}`}>
                    <p.icon className="size-7" />
                  </span>
                  <h3 className="mt-7 text-2xl font-bold">{p.title}</h3>
                  <p className="mt-2.5 text-ink-600">{p.text}</p>
                  <span className="mt-auto flex items-center justify-between border-t border-ink-100 pt-5 text-sm font-semibold text-ink-900">
                    {p.cta}
                    <span className="grid size-9 place-items-center rounded-full border border-ink-200 transition group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                      <ArrowRight className="size-4" />
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2 · Software (dark) */}
      <section className={`bg-midnight relative overflow-hidden text-white ${panel}`}>
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="oneKampus software"
            title="Run, teach, examine and hire — on one platform"
            highlight="one platform"
            intro="Every product shares one sign-in and one mobile app, so staff, parents and students learn it once."
            action={{ href: "/solutions", label: "All software" }}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <div key={s.id} {...reveal(i)}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-white/10 bg-white/[0.05] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-brand-400/60 hover:bg-white/[0.09]"
                >
                  <div className="flex items-center gap-4">
                    <span className="shrink-0 rounded-[22%] ring-1 ring-white/15 transition group-hover:scale-105"><SolutionIcon icon={s.icon} size={48} /></span>
                    <div>
                      <h3 className="text-lg font-semibold !text-white">{s.name}</h3>
                      <p className="text-sm text-ink-300">{s.tagline}</p>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-ink-200">
                    {s.highlights.map((h) => (
                      <li key={h} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sun-300" />{h}</li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-300 group-hover:text-sun-300">
                    Explore {s.name.replace("oneKampus ", "")} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · Store (light) */}
      <section className={panel}>
        <div className="container-x">
          <SectionHeading
            eyebrow="Kampus Store"
            title="Supplies, custom-made for your institute"
            highlight="custom-made"
            intro="Order in bulk at institute prices. Add items to your quote basket and we'll send a quotation within one working day."
            action={{ href: "/store", label: "Open the store" }}
          />
          <div className="mt-10 flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-6">
            {categories.map((c, i) => (
              <div key={c.id} {...reveal(i)} className="shrink-0">
                <Link
                  href={`/store/category/${c.slug}`}
                  className="card group flex h-full min-w-44 items-center gap-3 p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-ink-950/5"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={c.icon} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight text-ink-900">{c.name}</span>
                    <span className="mt-0.5 block text-xs text-ink-500">{c._count.products} items</span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.slice(0, 4).map((p, i) => (
              <div key={p.id} {...reveal(i)}><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · How it works (dark) */}
      <section className={`bg-midnight relative overflow-hidden text-white ${panel}`}>
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="How it works"
            title="From first call to a running campus"
            highlight="running campus"
            action={{ href: "/book-demo", label: "Start with a demo" }}
          />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ClipboardList, title: "Tell us what you need", text: "Book a demo for software or send a quote basket for supplies." },
              { icon: Laptop, title: "See it working", text: "We show the software with your use case and share samples of printed items." },
              { icon: Wrench, title: "We set everything up", text: "Accounts, data import and branding — and production of your supplies." },
              { icon: PackageCheck, title: "Go live & get support", text: "Training for your staff, delivery to your campus and ongoing support." },
            ].map((step, i) => (
              <li key={step.title} {...reveal(i)}>
                <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-white/10 bg-white/[0.05] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-sun-300/50">
                  <div className="flex items-center justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-900/50">
                      <step.icon className="size-6" />
                    </span>
                    <span className="rounded-full bg-sun-400 px-3 py-1 font-display text-sm font-bold text-ink-950">Step {i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold !text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-ink-300">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 · Services (light) — equal cards in one tidy grid */}
      <section className={panel}>
        <div className="container-x">
          <SectionHeading
            eyebrow="Services"
            title="Hands-on help, not just products"
            highlight="Hands-on help"
            intro="Our team does the setup, printing and training so your staff don't have to."
            action={{ href: "/services", label: "All services" }}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((s, i) => (
              <div key={s.id} {...reveal(i)}>
                <Link href={`/services#${s.slug}`} className="card group flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-950/5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <span className="mt-5 block font-display text-lg font-semibold leading-snug text-ink-950">{s.name}</span>
                  <span className="mt-2 block text-sm text-ink-600">{s.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600">
                    Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (only when real ones are published in admin) */}
      {testimonials.length > 0 && (
        <section className={`bg-paper-100 ${panel}`}>
          <div className="container-x">
            <SectionHeading eyebrow="Institutes on oneKampus" title="What our partners say" highlight="partners" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <figure key={t.id} {...reveal(i)} className="card p-6">
                  <Quote className="size-7 text-sun-400" />
                  <blockquote className="mt-4 text-ink-800">{t.quote}</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <strong className="text-ink-950">{t.name}</strong>
                    <span className="text-ink-500"> · {t.role}, {t.institution}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}

function HeroCollage({
  solutions, products,
}: {
  solutions: Awaited<ReturnType<typeof getSolutions>>;
  products: StoreProduct[];
}) {
  const photos = products.filter((p) => p.image).slice(0, 3);
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="pointer-events-none absolute -inset-10 rounded-full bg-brand-500/20 blur-3xl" />
      <div {...enter(6)} className="enter absolute -left-8 bottom-8 z-10 hidden sm:block">
        <div className="float flex items-center gap-2.5 rounded-2xl bg-sun-400 px-4 py-3 text-ink-950 shadow-xl shadow-sun-500/30" style={{ "--rot": "-3deg", "--d": "0.6s" } as React.CSSProperties}>
          <Zap className="size-5" />
          <span className="text-sm font-bold leading-tight">Quote in 1<br />working day</span>
        </div>
      </div>
      <div {...enter(2)} className="enter relative">
        <div className="float card p-6 shadow-2xl shadow-black/40" style={{ "--rot": "1deg" } as React.CSSProperties}>
          <p className="eyebrow">Software</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {solutions.slice(0, 6).map((s) => (
              <Link key={s.id} href={`/solutions/${s.slug}`} className="group flex flex-col items-center gap-2 rounded-2xl p-3 text-center transition hover:bg-paper-100">
                <span className="transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <SolutionIcon icon={s.icon} size={52} />
                </span>
                <span className="text-xs font-semibold text-ink-800">{s.name.replace("oneKampus ", "")}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div {...enter(4)} className="enter relative -mt-6 ml-8 sm:ml-16">
        <div className="float card p-5 shadow-2xl shadow-black/40" style={{ "--rot": "-1deg", "--d": "1.2s" } as React.CSSProperties}>
          <div className="flex items-center justify-between">
            <p className="eyebrow">Kampus Store</p>
            <Link href="/store" className="text-xs font-semibold text-brand-600 hover:underline">Shop all →</Link>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {photos.map((p) => (
              <Link key={p.id} href={`/store/${p.slug}`} className="group overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageSrc(p.image!, 300)} alt={p.name} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
