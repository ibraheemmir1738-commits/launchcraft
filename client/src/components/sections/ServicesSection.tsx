/**
 * ServicesSection — LaunchCraft
 * Design: 4 elegant service cards with hover lift + purple glow
 */
import { Palette, Code2, Search, Settings2 } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const services = [
  {
    icon: Palette,
    number: "01",
    title: "Website Design",
    desc: "Custom designs tailored to each business. Every pixel is intentional — built to reflect your brand and convert your visitors.",
    tags: ["Brand Identity", "UI/UX", "Wireframing"],
  },
  {
    icon: Code2,
    number: "02",
    title: "Website Development",
    desc: "Fast, responsive, modern websites built with clean code. Optimised for performance, accessibility, and search engines.",
    tags: ["React", "Performance", "Responsive"],
  },
  {
    icon: Search,
    number: "03",
    title: "SEO Foundations",
    desc: "Technical setup and best practices baked in from day one. Your site will be structured to rank and be found by the right customers.",
    tags: ["Technical SEO", "Meta Tags", "Speed"],
  },
  {
    icon: Settings2,
    number: "04",
    title: "Website Management",
    desc: "Updates, maintenance, and support so you never have to worry about your website again. We keep it fast, secure, and current.",
    tags: ["Updates", "Security", "Support"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] top-0 right-0 opacity-25" />
      <div className="container relative z-10">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              What We Do
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight max-w-xl" style={{ fontFamily: 'Syne, sans-serif' }}>
              End-to-end web services,{" "}
              <span className="gradient-text">done properly.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {services.map((svc, i) => (
            <ScrollReveal key={svc.number} delay={i * 0.08}>
              <div className="glass-card rounded-2xl p-8 group hover:bg-white/[0.05] hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_16px_48px_oklch(0_0_0/0.4),0_0_0_1px_oklch(0.62_0.26_295/0.12)]">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[oklch(0.62_0.26_295/0.1)] flex items-center justify-center group-hover:bg-[oklch(0.62_0.26_295/0.2)] transition-colors duration-300">
                    <svc.icon size={22} className="text-[oklch(0.62_0.26_295)]" />
                  </div>
                  <span className="text-5xl font-bold text-white/[0.04] group-hover:text-white/[0.07] transition-colors" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {svc.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {svc.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  {svc.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-[oklch(0.62_0.26_295/0.08)] text-[oklch(0.75_0.18_295)] border border-[oklch(0.62_0.26_295/0.15)]"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
