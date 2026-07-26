import { Star, Fish, Users, ShoppingBasket } from "lucide-react";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ScrollReveal from "@/components/ScrollReveal";
import BestsellersPin from "@/components/BestsellersPin";
import CallButton from "@/components/CallButton";
import TiltCard from "@/components/TiltCard";
import CoastalBackdrop from "@/components/CoastalBackdrop";
import { menu, testimonials } from "@/lib/site-config";

export default function HomePage() {
  const featured = menu.flatMap((c) => c.items.filter((i) => i.tag === "bestseller")).slice(0, 4);

  return (
    <div>
      <Hero eyebrow="Miami River, Miami" heading="Dockside Fresh, Family Run." />

      <Marquee
        items={["~4,200 Google Reviews", "3rd-Generation Family", "Fish Market & Grille", "Miami River"]}
        className="border-y border-black/5 bg-brand-50 text-brand-700"
      />

      {/* Value props */}
      <ScrollReveal className="container-page grid gap-6 py-20 sm:grid-cols-3">
        {[
          { icon: ShoppingBasket, title: "Fish Market & Grille", desc: "Buy fresh off the counter, or have it grilled right where you sit." },
          { icon: Users, title: "Three Generations", desc: "Run today by Maria Garcia and her sons, Esteban Jr. and Luis." },
          { icon: Fish, title: "~4,200 Reviews", desc: "One of the most-reviewed seafood spots in Miami — for good reason." },
        ].map((item) => (
          <TiltCard key={item.title} className="rounded-2xl border border-brand-600/15 bg-white p-7 shadow-sm">
            <item.icon className="h-9 w-9 text-brand-600" />
            <p className="mt-4 font-display text-lg font-semibold text-ink-900">{item.title}</p>
            <p className="mt-2 text-sm text-ink-900/60">{item.desc}</p>
          </TiltCard>
        ))}
      </ScrollReveal>

      <BestsellersPin items={featured} />

      {/* Testimonial teaser */}
      <ScrollReveal className="container-page py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center gap-1 text-brand-600">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-brand-600" />
            ))}
          </div>
          <p className="mt-6 font-display text-2xl font-medium leading-tight text-ink-900 sm:text-4xl">
            &ldquo;{testimonials[0].quote}&rdquo;
          </p>
          <p className="mt-5 text-sm text-ink-900/60">
            — {testimonials[0].name}, {testimonials[0].location}
          </p>
          <p className="mt-1 text-xs text-ink-900/40">Sample testimonial for demo purposes</p>
        </div>
      </ScrollReveal>

      {/* CTA */}
      <section className="relative overflow-hidden py-24 text-center text-ink-900">
        <CoastalBackdrop />
        <div className="container-page relative z-10">
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">
            Come By the Counter.
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-medium text-ink-900/70">
            Fresh catch, family recipes, and three generations of doing it right on the Miami River.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <CallButton className="px-8 py-4 text-base shadow-lg" />
          </div>
        </div>
      </section>
    </div>
  );
}
