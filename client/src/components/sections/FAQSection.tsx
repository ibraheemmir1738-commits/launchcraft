/**
 * FAQSection — LaunchCraft
 * Design: Modern accordion, purple active state, smooth animations
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const faqs = [
  {
    q: "How much does a website cost?",
    a: "Every project is different, but most websites start from $1,500 depending on requirements. We provide a detailed, transparent quote after a discovery call — no surprises.",
  },
  {
    q: "How long does a website take to build?",
    a: "Most projects are completed within 2–6 weeks depending on scope. We'll give you a clear timeline before we start so you can plan accordingly.",
  },
  {
    q: "Do you provide website maintenance?",
    a: "Yes. We offer an optional Website Care Plan for $149/month, which covers updates, security monitoring, performance checks, content edits, and technical support.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Absolutely. We can refresh, modernise, or completely rebuild your current website. Whether it's a visual update or a full rebuild from scratch, we'll assess what makes the most sense for your goals.",
  },
  {
    q: "Will my website work on mobile devices?",
    a: "Yes. Every website we build is designed to work seamlessly across desktop, tablet, and mobile. Mobile-first design is a core part of our process, not an afterthought.",
  },
  {
    q: "Do you help with SEO?",
    a: "Yes. Every website includes foundational SEO best practices and technical optimisation — proper site structure, meta tags, page speed, and more. We set your site up to be found.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative overflow-hidden" style={{ background: "oklch(0.09 0.005 285)" }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="glow-orb w-[400px] h-[400px] top-1/2 right-0 -translate-y-1/2 opacity-15" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
          {/* Left */}
          <ScrollReveal direction="left">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                FAQ
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-5" style={{ fontFamily: 'Syne, sans-serif' }}>
                Questions{" "}
                <span className="gradient-text">answered.</span>
              </h2>
              <p className="text-white/45 text-base leading-relaxed mb-8" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Can't find what you're looking for? Reach out and we'll answer any question you have.
              </p>
              <a
                href="https://wa.me/60179894164?text=Hi%20LaunchCraft%2C%20I%27d%20like%20to%20discuss%20a%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[oklch(0.62_0.26_295/0.3)] text-[oklch(0.75_0.18_295)] text-sm font-semibold hover:bg-[oklch(0.62_0.26_295/0.08)] transition-all duration-200"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Ask a Question
              </a>
            </div>
          </ScrollReveal>

          {/* Right: Accordion */}
          <ScrollReveal direction="right">
            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                    open === i
                      ? "border-[oklch(0.62_0.26_295/0.3)] bg-[oklch(0.62_0.26_295/0.05)]"
                      : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.12]"
                  }`}
                >
                  <button
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                  >
                    <span
                      className={`text-sm font-semibold leading-snug transition-colors duration-200 ${
                        open === i ? "text-white" : "text-white/70"
                      }`}
                      style={{ fontFamily: 'Syne, sans-serif' }}
                    >
                      {faq.q}
                    </span>
                    <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                      open === i
                        ? "bg-[oklch(0.62_0.26_295)] text-white"
                        : "bg-white/[0.06] text-white/50"
                    }`}>
                      {open === i ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="px-6 pb-5">
                          <p className="text-white/55 text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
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
