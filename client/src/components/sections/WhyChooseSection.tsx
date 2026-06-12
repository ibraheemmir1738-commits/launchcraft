/**
 * WhyChooseSection — LaunchCraft
 * Design: Two-column layout, left text + right feature list
 */
import { CheckCircle2 } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const reasons = [
  {
    title: "End-to-end delivery",
    desc: "From strategy and design to development and launch — we handle every step so you don't have to manage multiple vendors.",
  },
  {
    title: "No technical headaches",
    desc: "You'll never need to understand code, hosting, or servers. We take care of all the technical complexity.",
  },
  {
    title: "Professional design",
    desc: "Every website is custom-designed to reflect your brand — not a template dressed up to look original.",
  },
  {
    title: "Fast communication",
    desc: "You'll always know where your project stands. We respond quickly and keep you informed throughout.",
  },
  {
    title: "Business-focused approach",
    desc: "We build websites with one goal: to help your business grow. Every decision is made with your customers in mind.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "oklch(0.09 0.005 285)" }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="glow-orb w-[500px] h-[500px] bottom-0 left-0 opacity-20" />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <ScrollReveal direction="left">
            <div>
              <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Why LaunchCraft
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
                A partner, not just{" "}
                <span className="gradient-text">a vendor.</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed mb-8" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Most agencies hand you a website and disappear. We build long-term relationships with the businesses we work with — because your success is our portfolio.
              </p>
              <a
                href="https://wa.me/60179894164?text=Hi%20LaunchCraft%2C%20I%27d%20like%20to%20discuss%20a%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[oklch(0.62_0.26_295)] text-white font-semibold text-sm hover:bg-[oklch(0.68_0.26_295)] transition-all duration-200 shadow-[0_0_20px_oklch(0.62_0.26_295/0.3)]"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Start a Conversation
              </a>
            </div>
          </ScrollReveal>

          {/* Right */}
          <ScrollReveal direction="right">
            <div className="space-y-4">
              {reasons.map((reason, i) => (
                <div
                  key={reason.title}
                  className="flex gap-4 p-5 rounded-xl glass-card group hover:bg-white/[0.04] transition-colors duration-300"
                >
                  <div className="mt-0.5 shrink-0">
                    <CheckCircle2 size={20} className="text-[oklch(0.62_0.26_295)]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {reason.title}
                    </h4>
                    <p className="text-white/45 text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      {reason.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
