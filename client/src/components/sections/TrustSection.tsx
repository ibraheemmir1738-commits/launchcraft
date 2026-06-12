/**
 * TrustSection — LaunchCraft
 * Design: 4 credibility cards with icon + accent border
 */
import { Zap, Smartphone, TrendingUp, HeadphonesIcon } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const items = [
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "Most projects completed within 2–6 weeks, without cutting corners on quality.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    desc: "Every website is built to perform flawlessly across all devices and screen sizes.",
  },
  {
    icon: TrendingUp,
    title: "Conversion-Focused",
    desc: "Layouts and copy engineered to turn visitors into enquiries and paying customers.",
  },
  {
    icon: HeadphonesIcon,
    title: "Ongoing Support",
    desc: "We don't disappear after launch. Continued care plans keep your site running perfectly.",
  },
];

export default function TrustSection() {
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: "oklch(0.09 0.005 285)" }}>
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="container">
        <ScrollReveal>
          <p className="text-center text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-12" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Built for businesses that want results.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.08}>
              <div className="accent-card rounded-xl p-6 group hover:bg-white/[0.04] transition-colors duration-300">
                <div className="w-10 h-10 rounded-lg bg-[oklch(0.62_0.26_295/0.12)] flex items-center justify-center mb-4 group-hover:bg-[oklch(0.62_0.26_295/0.2)] transition-colors duration-300">
                  <item.icon size={20} className="text-[oklch(0.62_0.26_295)]" />
                </div>
                <h3 className="text-white font-semibold mb-2 text-base" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  {item.desc}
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
