/**
 * HeroSection — LaunchCraft
 * Design: Asymmetric layout, headline left, mockup right
 * Glow orbs, animated headline, two CTAs
 */
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const WA_URL = "https://wa.me/60179894164?text=Hi%20LaunchCraft%2C%20I%27d%20like%20to%20discuss%20a%20website%20project.";

const words = ["Websites", "that", "turn", "visitors", "into", "customers"];

export default function HeroSection() {
  const handleScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background glow orbs */}
      <div className="glow-orb w-[600px] h-[600px] -top-32 -left-32 opacity-60" />
      <div className="glow-orb w-[400px] h-[400px] top-1/2 right-0 -translate-y-1/2 opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(0.62_0.26_295/0.08),transparent)]" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(oklch(1 0 0 / 1) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="container relative z-10 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[oklch(0.62_0.26_295/0.3)] bg-[oklch(0.62_0.26_295/0.08)] mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.62_0.26_295)] animate-pulse" />
              <span className="text-xs font-medium text-[oklch(0.75_0.18_295)]" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Premium Web Design Agency
              </span>
            </motion.div>

            {/* Headline */}
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className={`inline-block mr-3 ${
                    word === "turn" || word === "customers"
                      ? "gradient-text"
                      : "text-white"
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="text-lg text-white/55 leading-relaxed mb-10 max-w-lg"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              We handle the website. You focus on the business.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press pulse-cta inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[oklch(0.62_0.26_295)] text-white font-semibold text-sm hover:bg-[oklch(0.68_0.26_295)] transition-all duration-200 shadow-[0_0_24px_oklch(0.62_0.26_295/0.4)]"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Book a Call
                <ArrowRight size={16} />
              </a>
              <button
                onClick={() => handleScroll("#portfolio")}
                className="btn-press inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-white/[0.12] text-white/70 font-semibold text-sm hover:text-white hover:border-white/25 transition-all duration-200"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                <Play size={14} className="text-[oklch(0.62_0.26_295)]" />
                View Our Work
              </button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="mt-12 flex items-center gap-6 text-sm text-white/35"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              <span className="flex items-center gap-1.5">
                <span className="text-[oklch(0.62_0.26_295)]">✓</span> Mobile-first
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[oklch(0.62_0.26_295)]">✓</span> Fast delivery
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[oklch(0.62_0.26_295)]">✓</span> Ongoing support
              </span>
            </motion.div>
          </div>

          {/* Right: Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="relative"
          >
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,oklch(0.62_0.26_295/0.2),transparent)] blur-2xl" />
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/hero-mockup-HNjr6LhwohywZqxNQJTEAQ.webp"
                alt="Premium website mockup built by LaunchCraft"
                className="relative w-full rounded-2xl shadow-[0_32px_80px_oklch(0_0_0/0.6)]"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[oklch(0.07_0.005_285)] to-transparent pointer-events-none" />
    </section>
  );
}
