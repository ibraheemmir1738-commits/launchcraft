/**
 * TestimonialsSection — LaunchCraft
 * Design: 3 glass testimonial cards with star ratings
 */
import { Star } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const testimonials = [
  {
    name: "Sarah Tan",
    role: "Owner, The Courtyard Café",
    quote: "LaunchCraft completely transformed how our café presents itself online. Within the first month of launching, we saw a noticeable increase in reservation enquiries. The design is beautiful and our customers always comment on how professional it looks.",
    stars: 5,
    initials: "ST",
  },
  {
    name: "Marcus Lim",
    role: "Director, Pinnacle Realty Group",
    quote: "We needed a website that matched the premium nature of our property listings. LaunchCraft delivered exactly that — and the whole process was smooth, fast, and stress-free. They clearly understood what we needed without us having to over-explain.",
    stars: 5,
    initials: "ML",
  },
  {
    name: "Priya Nair",
    role: "Founder, BrightMinds Tuition Centre",
    quote: "As someone with zero technical knowledge, I was worried about the whole process. LaunchCraft handled everything and kept me updated at every stage. The website looks incredible and our enrolments have grown since we launched.",
    stars: 5,
    initials: "PN",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2 opacity-15" />
      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Client Stories
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              Businesses that{" "}
              <span className="gradient-text">trust LaunchCraft.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <div className="glass-card rounded-2xl p-7 flex flex-col gap-5 hover:bg-white/[0.05] hover:-translate-y-1 transition-all duration-300">
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={14} className="text-[oklch(0.62_0.26_295)] fill-[oklch(0.62_0.26_295)]" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-white/60 text-sm leading-relaxed flex-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  "{t.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-white/[0.06]">
                  <div className="w-9 h-9 rounded-full bg-[oklch(0.62_0.26_295/0.2)] flex items-center justify-center text-[oklch(0.75_0.18_295)] text-xs font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold" style={{ fontFamily: 'Syne, sans-serif' }}>{t.name}</p>
                    <p className="text-white/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
