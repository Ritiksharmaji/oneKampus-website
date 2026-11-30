import { BadgePercent, Palette, Truck } from "lucide-react";
import { PageHeader } from "@/components/ui";

export function StoreHeader({ title, intro }: { title?: string; intro?: string }) {
  const own = !title;
  return (
    <PageHeader
      eyebrow="Kampus Store"
      title={title ?? "School supplies, made for your institute"}
      highlight={own ? "made for your institute" : undefined}
      intro={intro ?? "Add what you need to your quote basket — with quantities, sizes and printing — and we'll send a quotation within one working day."}
    >
      <ul className="mt-9 flex flex-wrap gap-3 text-sm font-medium text-ink-100">
        <li className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur"><BadgePercent className="size-5 text-sun-300" /> Institute bulk pricing</li>
        <li className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur"><Palette className="size-5 text-sun-300" /> Your logo and colours</li>
        <li className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur"><Truck className="size-5 text-sun-300" /> Delivered to your campus</li>
      </ul>
    </PageHeader>
  );
}
