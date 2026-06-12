/**
 * CtaSection — LaunchCraft
 * Design: Full-width dark section with glow, large headline, CTA
 */
import { ArrowRight } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const WA_URL = "https://wa.me/60179894164?text=Hi%20LaunchCraft%2C%20I%27d%20like%20to%20discuss%20a%20website%20project.";

export default function CtaSection() {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "oklch(0.09 0.005 285)" }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      {/* Large glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,oklch(0.62_0.26_295/0.1),transparent)]" />

      <div className="container relative z-10 text-center">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5 max-w-3xl mx-auto" style={{ fontFamily: 'Syne, sans-serif' }}>
            Ready to launch a website that{" "}
            <span className="gradient-text">works as hard as you do?</span>
          </h2>
          <p className="text-white/45 text-lg mb-10 max-w-xl mx-auto" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Let's build something your customers will remember.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press pulse-cta inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[oklch(0.62_0.26_295)] text-white font-semibold text-base hover:bg-[oklch(0.68_0.26_295)] transition-all duration-200 shadow-[0_0_32px_oklch(0.62_0.26_295/0.4)]"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Book a Call
              <ArrowRight size={18} />
            </a>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-press inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/[0.12] text-white/70 font-semibold text-base hover:text-white hover:border-white/25 transition-all duration-200"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Send a Message
            </button>
          </div>
        </ScrollReveal>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
