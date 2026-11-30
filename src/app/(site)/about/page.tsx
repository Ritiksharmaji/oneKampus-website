import type { Metadata } from "next";
import { Boxes, GraduationCap, HeartHandshake, Laptop, Layers, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { getSettings } from "@/lib/content";
import { CtaBand } from "@/components/cta-band";
import { PageHeader, Panel, SectionHeading } from "@/components/ui";
import { reveal } from "@/lib/motion";

export const metadata: Metadata = {
  title: "About oneKampus",
  description: "oneKampus is one partner for everything an educational institute needs — software, supplies and services.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Layers, title: "One partner, not five vendors", text: "Software, printing, uniforms and stationery from one team that knows your institute." },
  { icon: Sparkles, title: "Simple for every user", text: "Owners, teachers, parents and students learn one login and one app." },
  { icon: ShieldCheck, title: "Your data stays yours", text: "Your institute's data is kept private, backed up and exportable whenever you need it." },
  { icon: HeartHandshake, title: "Here after go-live", text: "Training, support and re-orders long after the first delivery." },
];

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Built for the people who run institutes"
        highlight="run institutes"
        intro={`${settings.companyName} started with a simple idea: a school shouldn't need a different vendor for every problem. Today we build the software that runs institutes and supply the things students use every day.`}
      />

      <Panel>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our mission" title="Make running an institute easier, end to end" highlight="end to end" />
            <div {...reveal(1)} className="mt-6 space-y-4 text-lg text-ink-600">
              <p>
                Principals and administrators spend too much time on spreadsheets, follow-ups and chasing suppliers.
                We bring admissions, fees, attendance, online learning, exams and hiring into one platform — and
                take care of the physical supplies as well.
              </p>
              <p>
                Whether you are a single coaching centre or a group of schools, we start with what you need today
                and grow with you.
              </p>
            </div>
          </div>
          <div {...reveal(1, "scale")} className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Laptop, title: "Software", text: "Manage, Learn, Assess, Hire, App and Sites" },
              { icon: Boxes, title: "Kampus Store", text: "Notebooks, uniforms, stationery and ID cards" },
              { icon: Wrench, title: "Services", text: "Setup, data migration, training and printing" },
              { icon: GraduationCap, title: "Every institute", text: "Schools, colleges and coaching centres" },
            ].map((b, i) => (
              <div key={b.title} className={`card p-6 shadow-xl shadow-ink-950/5 ${i % 2 ? "sm:translate-y-6" : ""}`}>
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/30"><b.icon className="size-5" /></span>
                <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <Panel dark>
        <SectionHeading dark eyebrow="What we stand for" title="Four promises to every institute" highlight="every institute" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <div key={v.title} {...reveal(i)} className="rounded-[var(--radius-card)] border border-white/10 bg-white/[0.05] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-sun-300/50">
              <span className="grid size-12 place-items-center rounded-2xl bg-sun-400 text-ink-950 shadow-lg shadow-sun-500/20"><v.icon className="size-5" /></span>
              <h3 className="mt-5 text-lg font-semibold !text-white">{v.title}</h3>
              <p className="mt-2 text-sm text-ink-300">{v.text}</p>
            </div>
          ))}
        </div>
      </Panel>

      <CtaBand title="Let's work together" />
    </>
  );
}
