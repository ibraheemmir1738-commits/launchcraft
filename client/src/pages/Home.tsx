/**
 * Home — LaunchCraft
 * Design: Obsidian Agency — Dark Luxury / Obsidian Minimalism
 * Fonts: Syne (display) + DM Sans (body)
 * Accent: Electric Violet-Purple oklch(0.62 0.26 295)
 */
import Navbar from "@/components/Navbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import HeroSection from "@/components/sections/HeroSection";
import TrustSection from "@/components/sections/TrustSection";
import ServicesSection from "@/components/sections/ServicesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import ClientPortfolioCarousel from "@/components/sections/ClientPortfolioCarousel";
import PricingSection from "@/components/sections/PricingSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import FAQSection from "@/components/sections/FAQSection";
import CtaSection from "@/components/sections/CtaSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "oklch(0.07 0.005 285)" }}>
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <HowItWorksSection />
        <PortfolioSection />
        <WhyChooseSection />
        <ClientPortfolioCarousel />
        <PricingSection />
        <IndustriesSection />
        <FAQSection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
