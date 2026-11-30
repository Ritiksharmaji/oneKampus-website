import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarCheck, Clock, MonitorPlay } from "lucide-react";
import { getSolutions } from "@/lib/content";
import { InfoCard, PageHeader, Panel } from "@/components/ui";
import { DemoForm } from "./demo-form";

export const metadata: Metadata = {
  title: "Book a free demo",
  description: "See oneKampus Manage, Learn, Assess and Hire in a free 30-minute demo tailored to your institute.",
  alternates: { canonical: "/book-demo" },
};

export default async function BookDemoPage() {
  const solutions = await getSolutions();
  const options = solutions.map((s) => ({ slug: s.slug, name: s.name }));

  return (
    <>
      <PageHeader
        eyebrow="Free demo"
        title="See oneKampus with your own use case"
        highlight="your own use case"
        intro="Pick a product and a day that suits you. A product specialist will call to confirm the time."
      />
      <Panel>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <InfoCard
            title="What to expect"
            items={[
              { icon: Clock, title: "30 minutes, online", text: "A live walkthrough over Google Meet or Zoom — or at your campus if you're nearby." },
              { icon: MonitorPlay, title: "Tailored to you", text: "We show the modules that matter for your institute type and size." },
              { icon: CalendarCheck, title: "No obligation", text: "Get pricing and a setup plan. Decide in your own time." },
            ]}
          />
          <Suspense fallback={<div className="card h-96 animate-pulse bg-paper-100" />}>
            <DemoForm solutions={options} />
          </Suspense>
        </div>
      </Panel>
    </>
  );
}
