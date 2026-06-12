/**
 * PricingSection — LaunchCraft
 * Design: Two premium pricing cards — project + care plan
 * Featured card elevated with glow, consultative copy
 */
import { Check, ArrowRight } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const WA_URL = "https://wa.me/60179894164?text=Hi%20LaunchCraft%2C%20I%27d%20like%20to%20discuss%20a%20website%20project.";

const projectFeatures = [
  "Custom website design",
  "Mobile responsive development",
  "Contact forms",
  "Basic SEO setup",
  "Fast loading performance",
  "Launch support",
];

const careFeatures = [
  "Website updates",
  "Security monitoring",
  "Performance checks",
  "Content edits",
  "Technical support",
  "Monthly maintenance",
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden" style={{ background: "oklch(0.09 0.005 285)" }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="glow-orb w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15" />

      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Investment
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Transparent pricing.{" "}
              <span className="gradient-text">Real value.</span>
            </h2>
            <p className="text-white/45 max-w-xl mx-auto text-base" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              We invest in understanding your business before we quote. Every project is scoped to deliver exactly what you need — nothing more, nothing less.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Card 1: Website Design & Development */}
          <ScrollReveal delay={0.05}>
            <div className="pricing-featured rounded-2xl p-8 flex flex-col h-full relative overflow-hidden" style={{ background: "oklch(0.11 0.007 285)" }}>
              {/* Featured badge */}
              <div className="absolute top-0 right-0">
                <div className="bg-[oklch(0.62_0.26_295)] text-white text-xs font-semibold px-4 py-1.5 rounded-bl-xl rounded-tr-xl" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Most Popular
                </div>
              </div>

              {/* Purple top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[oklch(0.62_0.26_295)] to-transparent" />

              <div className="mb-6">
                <p className="text-[oklch(0.62_0.26_295)] text-xs font-semibold uppercase tracking-widest mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Website Design & Development
                </p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-white/50 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>Starting from</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>$1,500</span>
                </div>
                <p className="text-white/40 text-xs mt-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  One-time project investment
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {projectFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-white/70" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    <div className="w-5 h-5 rounded-full bg-[oklch(0.62_0.26_295/0.15)] flex items-center justify-center shrink-0">
                      <Check size={11} className="text-[oklch(0.62_0.26_295)]" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Note */}
              <p className="text-white/35 text-xs italic mb-6 leading-relaxed border-t border-white/[0.06] pt-5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                "Every project is unique. Final pricing depends on scope, pages, and functionality required."
              </p>

              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[oklch(0.62_0.26_295)] text-white font-semibold text-sm hover:bg-[oklch(0.68_0.26_295)] transition-all duration-200 shadow-[0_0_24px_oklch(0.62_0.26_295/0.3)]"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Get a Custom Quote
                <ArrowRight size={15} />
              </a>
            </div>
          </ScrollReveal>

          {/* Card 2: Website Care Plan */}
          <ScrollReveal delay={0.12}>
            <div className="glass-card rounded-2xl p-8 flex flex-col h-full relative overflow-hidden border border-white/[0.07] hover:border-[oklch(0.62_0.26_295/0.2)] transition-colors duration-300">
              <div className="mb-6">
                <p className="text-[oklch(0.62_0.26_295)] text-xs font-semibold uppercase tracking-widest mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Website Care Plan
                </p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-5xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>$149</span>
                  <span className="text-white/50 text-base" style={{ fontFamily: 'DM Sans, sans-serif' }}>/month</span>
                </div>
                <p className="text-white/40 text-xs mt-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Optional ongoing retainer
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {careFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-white/70" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    <div className="w-5 h-5 rounded-full bg-[oklch(0.62_0.26_295/0.10)] flex items-center justify-center shrink-0">
                      <Check size={11} className="text-[oklch(0.62_0.26_295)]" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Spacer to align button */}
              <div className="border-t border-white/[0.06] pt-5 mb-6">
                <p className="text-white/35 text-xs leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Keep your website performing at its best every month — without lifting a finger.
                </p>
              </div>

              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border border-[oklch(0.62_0.26_295/0.3)] text-[oklch(0.75_0.18_295)] font-semibold text-sm hover:bg-[oklch(0.62_0.26_295/0.08)] hover:border-[oklch(0.62_0.26_295/0.5)] transition-all duration-200"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Learn More
                <ArrowRight size={15} />
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom reassurance */}
        <ScrollReveal delay={0.2}>
          <div className="text-center mt-10">
            <p className="text-white/30 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Not sure what you need? Book a free discovery call and we'll help you figure it out.
            </p>
          </div>
        </ScrollReveal>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
