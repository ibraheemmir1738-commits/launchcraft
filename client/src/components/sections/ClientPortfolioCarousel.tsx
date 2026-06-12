/**
 * ClientPortfolioCarousel — LaunchCraft
 * Design: Auto-scrolling carousel of real website screenshots
 * Smooth, continuous scroll with pause on hover
 */
import { useEffect, useRef, useState } from "react";
import ScrollReveal from "../ScrollReveal";

const portfolioItems = [
  {
    title: "Nexora",
    category: "SaaS Platform",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-1-minimal-saas-2bYXfy4FJYa9CrMSMxEyrf.webp",
  },
  {
    title: "Luxoria",
    category: "Fashion E-commerce",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-2-ecommerce-fashion-GW8uXtH6MbXbb8pLqFY5bG.webp",
  },
  {
    title: "Verve",
    category: "Creative Agency",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-3-creative-agency-HLeyDvKbLPVUjFQshWy8xK.webp",
  },
  {
    title: "Nexora Pro",
    category: "Tech Startup",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-4-tech-startup-ivuhCiXzsj4GJ72X5Ksm3N.webp",
  },
  {
    title: "Terra Vita",
    category: "Wellness Brand",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-5-wellness-brand-gc38TXm3KHSzLwcsortJTD.webp",
  },
  {
    title: "Prestige Realty",
    category: "Real Estate",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-6-real-estate-aRqPSrAheTeXdHKuzF5Vuo.webp",
  },
  {
    title: "Harvest & Honey",
    category: "Restaurant & Café",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663755187132/MdzvK9cdxJPjDxcbyQwzNn/portfolio-7-restaurant-cafe-UydL5UAg2wDg4mydLKVviR.webp",
  },
];

export default function ClientPortfolioCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let animationId: number;
    let scrollPosition = 0;

    const scroll = () => {
      if (!isPaused) {
        scrollPosition += 0.5; // Smooth, not-too-fast scroll speed
        container.scrollLeft = scrollPosition;

        // Loop back to start when reaching end
        if (scrollPosition >= container.scrollWidth - container.clientWidth) {
          scrollPosition = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[500px] h-[500px] top-0 right-0 opacity-15" />
      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Our Work
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Websites that{" "}
              <span className="gradient-text">deliver results.</span>
            </h2>
            <p className="text-white/45 max-w-xl mx-auto text-base" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Real websites we've built for real businesses. Each one designed to convert.
            </p>
          </div>
        </ScrollReveal>

        {/* Carousel */}
        <div
          ref={scrollContainerRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-6 overflow-x-hidden scroll-smooth pb-4"
          style={{ scrollBehavior: "smooth" }}
        >
          {portfolioItems.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-96 group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] hover:border-[oklch(0.62_0.26_295/0.3)] transition-all duration-300">
                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-white/[0.02]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Info overlay */}
                <div className="p-5 bg-white/[0.02] border-t border-white/[0.06] group-hover:bg-white/[0.05] transition-colors duration-300">
                  <h3 className="text-white font-bold text-base mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    {item.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
          {/* Duplicate items for seamless loop */}
          {portfolioItems.map((item, i) => (
            <div
              key={`dup-${i}`}
              className="flex-shrink-0 w-96 group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] hover:border-[oklch(0.62_0.26_295/0.3)] transition-all duration-300">
                <div className="relative h-64 overflow-hidden bg-white/[0.02]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-5 bg-white/[0.02] border-t border-white/[0.06] group-hover:bg-white/[0.05] transition-colors duration-300">
                  <h3 className="text-white font-bold text-base mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    {item.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Hint */}
        <div className="text-center mt-8">
          <p className="text-white/30 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Hover to pause · Scroll through our portfolio
          </p>
        </div>
      </div>
    </section>
  );
}
