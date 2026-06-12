/**
 * HowItWorksSection — LaunchCraft
 * Design: Premium timeline with 4 steps, connecting line, icons
 */
import { Phone, Map, Hammer, Rocket } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Book a Call",
    desc: "We start with a focused discovery call to understand your business, goals, and what success looks like for your website.",
  },
  {
    icon: Map,
    step: "02",
    title: "Planning & Strategy",
    desc: "We map out the site structure, content plan, and design direction. No guesswork — everything is intentional.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Design & Build",
    desc: "Your website comes to life with custom design and clean development. You'll review and approve before anything goes live.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch & Grow",
    desc: "We handle the launch and stay on hand to support you. Your website is live, fast, and ready to convert.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "oklch(0.09 0.005 285)" }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="glow-orb w-[400px] h-[400px] bottom-0 left-0 opacity-20" />
      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              The Process
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              From first call to{" "}
              <span className="gradient-text">live website.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[oklch(0.62_0.26_295/0.3)] to-transparent" />

          {steps.map((step, i) => (
            <ScrollReveal key={step.step} delay={i * 0.1}>
              <div className="relative flex flex-col items-center text-center group">
                {/* Step circle */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-[oklch(0.12_0.006_285)] border border-[oklch(0.62_0.26_295/0.2)] flex items-center justify-center group-hover:border-[oklch(0.62_0.26_295/0.5)] group-hover:shadow-[0_0_24px_oklch(0.62_0.26_295/0.2)] transition-all duration-300">
                    <step.icon size={28} className="text-[oklch(0.62_0.26_295)]" />
                  </div>
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[oklch(0.62_0.26_295)] text-white text-xs font-bold flex items-center justify-center"
                    style={{ fontFamily: 'Syne, sans-serif' }}
                  >
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {step.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  {step.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
