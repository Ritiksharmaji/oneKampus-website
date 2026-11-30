import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Users } from "lucide-react";
import { getSolution, getSolutions } from "@/lib/content";
import { SolutionCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { SolutionIcon } from "@/components/icon";
import { ButtonLink, Panel, SectionHeading } from "@/components/ui";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/site";
import { reveal } from "@/lib/motion";

export async function generateStaticParams() {
  const solutions = await getSolutions();
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = await getSolution(slug);
  if (!s) return {};
  return {
    title: `${s.name} — ${s.tagline}`,
    description: s.summary,
    alternates: { canonical: `/solutions/${s.slug}` },
  };
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const [solution, all] = await Promise.all([getSolution(slug), getSolutions()]);
  if (!solution) notFound();
  const others = all.filter((s) => s.slug !== solution.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: solution.name,
          description: solution.summary,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web, iOS, Android",
          url: `${siteUrl}/solutions/${solution.slug}`,
          publisher: { "@type": "Organization", name: "oneKampus" },
        }}
      />
      {solution.faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: solution.faqs.map((f) => ({
              "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}

      <section className="bg-midnight relative overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="container-x relative grid gap-10 pb-16 pt-32 sm:pb-24 sm:pt-40 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <div className="enter"><SolutionIcon icon={solution.icon} size={64} /></div>
            <h1 className="enter mt-6 text-4xl font-semibold !text-white sm:text-5xl" style={{ "--d": "80ms" } as React.CSSProperties}>{solution.name}</h1>
            <p className="enter mt-3 text-xl text-sun-300" style={{ "--d": "140ms" } as React.CSSProperties}>{solution.tagline}</p>
            <p className="enter mt-5 max-w-2xl text-lg text-ink-300" style={{ "--d": "200ms" } as React.CSSProperties}>{solution.summary}</p>
            <div className="enter mt-8 flex flex-wrap gap-3" style={{ "--d": "260ms" } as React.CSSProperties}>
              <ButtonLink href={`/book-demo?solution=${solution.slug}`} size="lg" variant="sun">Book a demo</ButtonLink>
              {solution.appUrl && (
                <ButtonLink href={solution.appUrl} size="lg" variant="glass">Sign in</ButtonLink>
              )}
            </div>
          </div>
          <div className="card enter p-6 shadow-2xl shadow-black/30" style={{ "--d": "200ms" } as React.CSSProperties}>
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ink-500">
              <Users className="size-4" /> Built for
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {solution.audiences.map((a) => (
                <li key={a} className="rounded-full bg-paper-100 px-3 py-1.5 text-sm font-medium text-ink-800">{a}</li>
              ))}
            </ul>
            <h2 className="mt-6 text-sm font-semibold uppercase tracking-wider text-ink-500">Highlights</h2>
            <ul className="mt-3 space-y-2">
              {solution.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-ink-800">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-mint-500" /> {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Panel>
        <SectionHeading
          eyebrow="Features"
          title={`What you get with ${solution.name.replace("oneKampus ", "")}`}
          highlight={solution.name.replace("oneKampus ", "")}
          action={{ href: `/book-demo?solution=${solution.slug}`, label: "Book a demo" }}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solution.features.map((f, i) => (
            <div key={f.title} {...reveal(i)} className="card group relative overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-950/10">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 to-sun-400" />
              <span className="font-display text-sm font-bold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-ink-600">{f.description}</p>
            </div>
          ))}
        </div>
      </Panel>

      {solution.faqs.length > 0 && (
        <Panel tint>
          <div className="mx-auto max-w-3xl">
          <SectionHeading center eyebrow="FAQ" title="Questions institutes ask" highlight="institutes ask" />
          <div {...reveal()} className="mt-10 divide-y divide-ink-100 rounded-[var(--radius-card)] border border-ink-100 bg-paper-0 shadow-xl shadow-ink-950/5">
            {solution.faqs.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-900">
                  {f.q}
                  <span className="text-xl text-brand-500 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
          </div>
        </Panel>
      )}

      {others.length > 0 && (
        <Panel dark>
          <SectionHeading dark eyebrow="Works together" title="Pairs well with" highlight="Pairs well" action={{ href: "/solutions", label: "All software" }} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => (
              <div key={s.id} {...reveal(i)}><SolutionCard solution={s} dark /></div>
            ))}
          </div>
        </Panel>
      )}

      <CtaBand title={`Try ${solution.name} for your institute`} />
    </>
  );
}
