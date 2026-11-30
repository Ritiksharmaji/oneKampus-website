import type { Metadata } from "next";
import { realAddress } from "@/lib/site";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSettings } from "@/lib/content";
import { InfoCard, PageHeader, Panel } from "@/components/ui";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Talk to oneKampus about software, school supplies or services for your institute.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const s = await getSettings();
  const details = [
    { icon: Mail, label: "Email", value: s.email, href: `mailto:${s.email}` },
    { icon: Phone, label: "Phone", value: s.phone, href: `tel:${s.phone.replace(/\s/g, "")}` },
    ...(realAddress(s.address) ? [{ icon: MapPin, label: "Office", value: s.address }] : []),
    { icon: Clock, label: "Hours", value: s.hours },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We'd love to hear from you"
        highlight="hear from you"
        intro="Questions about software, supplies or a partnership? Send us a message and we'll reply within one working day."
      />
      <Panel>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <InfoCard
            title="Reach us directly"
            items={details.map((d) => ({
              icon: d.icon,
              title: d.label,
              text: d.href ? <a href={d.href} className="text-base font-semibold text-white hover:text-sun-300">{d.value}</a> : <span className="text-base text-white">{d.value}</span>,
            }))}
            footer={<p className="text-sm text-ink-300">Prefer a walkthrough? <a href="/book-demo" className="font-semibold text-sun-300 hover:underline">Book a free demo →</a></p>}
          />
          <Suspense fallback={<div className="card h-96 animate-pulse bg-paper-100" />}>
            <ContactForm />
          </Suspense>
        </div>
      </Panel>
    </>
  );
}
