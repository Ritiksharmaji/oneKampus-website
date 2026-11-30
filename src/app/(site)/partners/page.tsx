import type { Metadata } from "next";
import { BadgeIndianRupee, GraduationCap, Handshake } from "lucide-react";
import { InfoCard, PageHeader, Panel } from "@/components/ui";
import { PartnerForm } from "./partner-form";

export const metadata: Metadata = {
  title: "Become a oneKampus partner",
  description: "Sell oneKampus software and school supplies in your city as a distributor or reseller.",
  alternates: { canonical: "/partners" },
};

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="Grow with oneKampus in your city"
        highlight="in your city"
        intro="Already working with schools — as a stationery supplier, IT vendor or consultant? Offer them the full oneKampus range."
      />
      <Panel>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <InfoCard
            title="Why partner with us"
            items={[
              { icon: BadgeIndianRupee, title: "Earn on every sale", text: "Margins on store orders and recurring commission on software." },
              { icon: GraduationCap, title: "Training and material", text: "Product training, demo accounts, samples and brochures." },
              { icon: Handshake, title: "We handle delivery", text: "Production, setup and support are done by oneKampus." },
            ]}
          />
          <PartnerForm />
        </div>
      </Panel>
    </>
  );
}
