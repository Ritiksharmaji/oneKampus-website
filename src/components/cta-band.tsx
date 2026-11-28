import { ButtonLink } from "@/components/ui";
import { reveal } from "@/lib/motion";

export function CtaBand({
  title = "Let's set up your campus",
  text = "Tell us about your institute. We'll show you the software and send a quote for everything else.",
}: { title?: string; text?: string }) {
  return (
    <section className="container-x mt-24">
      <div {...reveal(0, "scale")} className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-600 to-ink-900 px-6 py-16 text-center sm:px-12 sm:py-20">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="drift pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-sun-400/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-brand-300/30 blur-3xl" />
        <h2 className="relative text-3xl font-bold !text-white sm:text-5xl">{title}</h2>
        <p className="relative mx-auto mt-5 max-w-xl text-lg text-brand-100">{text}</p>
        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/book-demo" size="lg" variant="sun">Book a free demo</ButtonLink>
          <ButtonLink href="/store" size="lg" variant="glass">Browse Kampus Store</ButtonLink>
        </div>
      </div>
    </section>
  );
}
