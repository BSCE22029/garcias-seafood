"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import CoastalBackdrop from "./CoastalBackdrop";
import KineticHeading from "./KineticHeading";
import Counter from "./Counter";
import CallButton from "./CallButton";
import { siteConfig } from "@/lib/site-config";

export default function Hero({
  eyebrow,
  heading,
  secondaryLabel = "View the Menu",
  secondaryHref = "/menu",
}: {
  eyebrow: string;
  heading: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = [eyebrowRef.current, subRef.current, ctaRef.current, statsRef.current].filter(Boolean);
    if (prefersReduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }
    gsap.fromTo(
      targets,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, delay: 0.5, ease: "power3.out" }
    );
  }, []);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden text-ink-900">
      <CoastalBackdrop />

      <div className="container-page relative z-10 py-28">
        <span
          ref={eyebrowRef}
          className="inline-flex items-center gap-2 rounded-full border border-brand-600/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700 backdrop-blur"
        >
          {eyebrow}
        </span>

        <KineticHeading
          text={heading}
          as="h1"
          delay={0.15}
          className="mt-6 font-display text-[11vw] font-semibold leading-[1] tracking-tight text-ink-900 sm:text-[7vw] lg:text-[5.5vw]"
        />

        <p ref={subRef} className="mt-8 max-w-xl text-lg text-ink-900/70 sm:text-xl">
          {siteConfig.description}
        </p>

        <div ref={ctaRef} className="mt-10 flex flex-wrap items-center gap-5">
          <CallButton className="px-7 py-3.5 text-base" />
          <a href={secondaryHref} data-cursor-grow className="group inline-flex items-center gap-2 text-base font-semibold text-ink-900">
            {secondaryLabel}
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>

        <div ref={statsRef} className="mt-16 grid grid-cols-3 gap-6 border-t border-ink-900/10 pt-8 sm:max-w-lg">
          {siteConfig.stats.map((s) => (
            <div key={s.label}>
              <Counter value={s.value} className="font-display text-3xl font-semibold text-brand-600 sm:text-4xl" />
              <p className="mt-1 text-xs text-ink-900/50 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-ink-900/40">
        <ChevronDown className="h-6 w-6" />
      </div>
    </section>
  );
}
