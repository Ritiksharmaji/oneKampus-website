import type { Metadata } from "next";
import { CheckCircle2, FileCheck2, Headset, MessageSquare, Wrench } from "lucide-react";
import { getServices } from "@/lib/content";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { ButtonLink, PageHeader, Panel, SectionHeading } from "@/components/ui";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Services for institutes",
  description: "Printing and branding, software setup and data migration, staff training, smart classrooms and event supplies — oneKampus services for schools and colleges.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="We don't just sell — we set it up with you"
        highlight="set it up with you"
        intro="From importing your student data to printing your annual-day certificates, our team does the work so your staff don't have to."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/contact?topic=services" size="lg" variant="sun">Talk to us about a service</ButtonLink>
          <ButtonLink href="#services" size="lg" variant="glass">See all services</ButtonLink>
        </div>
      </PageHeader>

      <Panel id="services">
        <SectionHeading eyebrow="What we do for you" title="Hands-on help for every part of your campus" highlight="every part" />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {services.map((s, i) => (
            <article
              key={s.id}
              id={s.slug}
              {...reveal(i)}
              className={`card group relative flex scroll-mt-24 flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-2xl hover:shadow-ink-950/10 sm:p-8 ${i === services.length - 1 && services.length % 2 ? "lg:col-span-2" : ""}`}
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 to-sun-400" />
              <div className="flex items-start gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/30 transition group-hover:-rotate-3 group-hover:scale-110">
                  <Icon name={s.icon} className="size-7" />
                </span>
                <div>
                  <span className="inline-block rounded-full bg-sun-100 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-sun-600">Service {String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-2xl font-bold">{s.name}</h2>
                  <p className="mt-2 text-ink-600">{s.summary}</p>
                </div>
              </div>
              <ul className="mt-6 grid gap-2.5 border-t border-ink-100 pt-6 sm:grid-cols-2">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-ink-800">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-500" /> {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Panel>

      <Panel dark>
        <SectionHeading
          dark
          eyebrow="How a service works"
          title="You tell us once — we handle the rest"
          highlight="we handle the rest"
          action={{ href: "/contact?topic=services", label: "Talk to us" }}
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MessageSquare, title: "Share what you need", text: "A call or a message with your requirements and timeline." },
            { icon: FileCheck2, title: "Get a clear plan", text: "Scope, samples and a quotation — no surprises later." },
            { icon: Wrench, title: "Our team does the work", text: "Setup, data import, printing or installation, done by us." },
            { icon: Headset, title: "Support afterwards", text: "Training for your staff and help whenever you need it." },
          ].map((step, i) => (
            <li key={step.title} {...reveal(i)}>
              <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-white/10 bg-white/[0.05] p-6 backdrop-blur">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-900/50"><step.icon className="size-5" /></span>
                  <span className="rounded-full bg-sun-400 px-3 py-1 font-display text-sm font-bold text-ink-950">Step {i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold !text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-300">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>

      <CtaBand />
    </>
  );
}
