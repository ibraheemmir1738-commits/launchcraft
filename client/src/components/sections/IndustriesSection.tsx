/**
 * IndustriesSection — LaunchCraft
 * Design: 8 industry cards in a grid, icon + name + subtle hover
 */
import { UtensilsCrossed, Building2, GraduationCap, Briefcase, ShoppingBag, MapPin, Heart, Wrench } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const industries = [
  {
    icon: UtensilsCrossed,
    name: "Restaurants & Cafés",
    desc: "Menus, reservations, and brand storytelling that fills tables.",
  },
  {
    icon: Building2,
    name: "Real Estate Agencies",
    desc: "Property listings, agent profiles, and lead capture that converts.",
  },
  {
    icon: GraduationCap,
    name: "Tutors & Education Centres",
    desc: "Course showcases, enrolment forms, and trust-building content.",
  },
  {
    icon: Briefcase,
    name: "Professional Services",
    desc: "Credibility-first websites for consultants, lawyers, and advisors.",
  },
  {
    icon: ShoppingBag,
    name: "E-commerce Brands",
    desc: "Online stores built to sell — fast, beautiful, and conversion-focused.",
  },
  {
    icon: MapPin,
    name: "Local Businesses",
    desc: "Get found locally and turn online visitors into walk-in customers.",
  },
  {
    icon: Heart,
    name: "Health & Wellness",
    desc: "Calming, professional websites for clinics, therapists, and coaches.",
  },
  {
    icon: Wrench,
    name: "Home Services",
    desc: "Quote request forms and service pages that generate real enquiries.",
  },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] top-0 left-0 opacity-15" />
      <div className="glow-orb w-[400px] h-[400px] bottom-0 right-0 opacity-15" />

      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Industries We Serve
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Built for Businesses{" "}
              <span className="gradient-text">Across Every Industry</span>
            </h2>
            <p className="text-white/45 max-w-xl mx-auto text-base" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              We create websites designed around your customers, your goals, and your industry.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry, i) => (
            <ScrollReveal key={industry.name} delay={i * 0.06}>
              <div className="industry-card glass-card rounded-xl p-6 border border-white/[0.07] cursor-default">
                <div className="w-11 h-11 rounded-xl bg-[oklch(0.62_0.26_295/0.1)] flex items-center justify-center mb-4">
                  <industry.icon size={22} className="text-[oklch(0.62_0.26_295)]" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2 leading-snug" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {industry.name}
                </h3>
                <p className="text-white/40 text-xs leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  {industry.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.2}>
          <div className="text-center mt-12">
            <p className="text-white/40 text-sm mb-5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Don't see your industry? We work with businesses of all kinds.
            </p>
            <a
              href="https://wa.me/60179894164?text=Hi%20LaunchCraft%2C%20I%27d%20like%20to%20discuss%20a%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[oklch(0.62_0.26_295/0.3)] text-[oklch(0.75_0.18_295)] font-semibold text-sm hover:bg-[oklch(0.62_0.26_295/0.08)] transition-all duration-200"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Let's Talk About Your Business
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
