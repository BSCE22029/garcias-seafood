import type { Metadata } from "next";
import MotionSection from "@/components/MotionSection";
import { siteConfig } from "@/lib/site-config";
import { Users, Fish, ShoppingBasket } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn the story behind ${siteConfig.name}, a Miami River family-run seafood institution.`,
};

export default function AboutPage() {
  return (
    <div className="container-page py-16 sm:py-24">
      <MotionSection>
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Our Story</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink-900 sm:text-5xl">
          Three Generations on the Miami River
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-900/70">
          {siteConfig.name} is a Miami River institution — part working fish market, part grille, and entirely
          family-run. Today it's Maria Garcia and her sons, Esteban Jr. and Luis, who keep the counter stocked with
          the day's fresh catch and the kitchen turning out the same recipes that built the name.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-900/70">
          Nearly 4,200 Google reviews later, the formula hasn&apos;t changed: buy it fresh, cook it simple, and
          treat every table like family.
        </p>
      </MotionSection>

      <MotionSection delay={0.1} className="mt-16 grid gap-6 sm:grid-cols-3">
        {[
          { icon: Users, title: "3rd Generation", desc: "Run today by Maria Garcia and her sons, Esteban Jr. and Luis." },
          { icon: Fish, title: "~4,200 Reviews", desc: "One of Miami's most-reviewed seafood spots." },
          { icon: ShoppingBasket, title: "Market & Grille", desc: "Buy it fresh off the counter, or have it cooked to order." },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-black/5 bg-brand-50 p-6">
            <item.icon className="h-8 w-8 text-brand-600" />
            <p className="mt-4 font-display text-xl font-bold text-ink-900">{item.title}</p>
            <p className="mt-2 text-sm text-ink-800/60">{item.desc}</p>
          </div>
        ))}
      </MotionSection>
    </div>
  );
}
