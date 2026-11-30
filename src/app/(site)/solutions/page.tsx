import type { Metadata } from "next";
import { getSolutions } from "@/lib/content";
import { SolutionCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { Database, Headset, KeyRound, Smartphone } from "lucide-react";
import { ButtonLink, PageHeader, Panel, SectionHeading } from "@/components/ui";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Software for institutes",
  description: "Institute management (ERP), online learning (LMS), online exams, hiring and a mobile app — oneKampus software for schools, colleges and coaching institutes.",
  alternates: { canonical: "/solutions" },
};

export default async function SolutionsPage() {
  const solutions = await getSolutions();
  return (
    <>
      <PageHeader
        eyebrow="oneKampus software"
        title="Software that runs your whole institute"
        highlight="whole institute"
        intro="Pick one product or use them all together — they share one sign-in, one mobile app and one support team."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/book-demo" size="lg" variant="sun">Book a free demo</ButtonLink>
          <ButtonLink href="#products" size="lg" variant="glass">See all products</ButtonLink>
        </div>
      </PageHeader>

      <Panel id="products" fill>
        <SectionHeading
          eyebrow="Products"
          title="Six products, one platform"
          highlight="one platform"
          intro="Start with what you need today and switch on more later — your data and logins carry over."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <div key={s.id} {...reveal(i)}><SolutionCard solution={s} /></div>
          ))}
        </div>
      </Panel>

      <Panel dark>
        <SectionHeading dark eyebrow="Why one platform" title="Learn it once, use it everywhere" highlight="use it everywhere" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: KeyRound, title: "One sign-in", text: "Staff, parents and students use the same login for every product." },
            { icon: Smartphone, title: "One mobile app", text: "Everything your institute uses, in one app on iOS and Android." },
            { icon: Database, title: "Data shared", text: "Students, batches and fees are entered once and used everywhere." },
            { icon: Headset, title: "One support team", text: "One number to call, whichever product you need help with." },
          ].map((b, i) => (
            <div key={b.title} {...reveal(i)} className="rounded-[var(--radius-card)] border border-white/10 bg-white/[0.05] p-6 backdrop-blur">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-900/50"><b.icon className="size-5" /></span>
              <h3 className="mt-5 text-lg font-semibold !text-white">{b.title}</h3>
              <p className="mt-2 text-sm text-ink-300">{b.text}</p>
            </div>
          ))}
        </div>
      </Panel>

      <CtaBand title="See it with your own data" text="Book a 30-minute demo and we'll walk you through the products that fit your institute." />
    </>
  );
}
