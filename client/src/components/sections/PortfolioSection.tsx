/**
 * PortfolioSection — LaunchCraft
 * Design: 3 portfolio cards with real mockup images, hover overlay
 */
import { ExternalLink } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const projects = [
  {
    title: "Lumière Restaurant",
    category: "Restaurant & Dining",
    desc: "A dark, elegant website for a fine dining restaurant. Reservation system, menu showcase, and brand storytelling.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-restaurant-ADNDgN5qZRszUWQ4g5k5t8.webp",
    tags: ["Custom Design", "Booking Integration", "Mobile-First"],
  },
  {
    title: "Prestige Properties",
    category: "Real Estate Agency",
    desc: "A professional real estate website with property listings, agent profiles, and a powerful search experience.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-realestate-NfscjP2GJ3mLwxrTEp6jSg.webp",
    tags: ["Property Search", "Lead Generation", "SEO"],
  },
  {
    title: "BrightPath Learning",
    category: "Education & Tutoring",
    desc: "A warm, professional website for a tutoring centre. Course listings, tutor profiles, and enrolment forms.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-education-W4WKbnnknz3GfXbN2GGzsZ.webp",
    tags: ["Course Listings", "Enrolment", "Brand Design"],
  },
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] top-1/2 right-0 -translate-y-1/2 opacity-20" />
      <div className="container relative z-10">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Our Work
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
                Websites that{" "}
                <span className="gradient-text">speak for themselves.</span>
              </h2>
            </div>
            <p className="text-white/40 text-sm max-w-xs text-right hidden sm:block" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Every project is custom-built from the ground up.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={i * 0.1}>
              <div className="group relative rounded-2xl overflow-hidden border border-white/[0.07] hover:border-[oklch(0.62_0.26_295/0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_64px_oklch(0_0_0/0.5)]">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-[oklch(0.07_0.005_285/0.7)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[oklch(0.62_0.26_295)] flex items-center justify-center shadow-[0_0_24px_oklch(0.62_0.26_295/0.5)]">
                      <ExternalLink size={18} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-[oklch(0.10_0.006_285)]">
                  <span className="text-xs font-medium text-[oklch(0.62_0.26_295)] uppercase tracking-wider" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {project.title}
                  </h3>
                  <p className="text-white/45 text-sm leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-xs text-white/40 bg-white/[0.04] border border-white/[0.06]"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {tag}
                      </span>
                    ))}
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
