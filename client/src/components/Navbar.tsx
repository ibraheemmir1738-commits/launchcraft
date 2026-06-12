/**
 * Navbar — LaunchCraft
 * Design: Sticky, glassmorphism, Syne font, purple accent CTA
 * Behavior: Transparent on top → frosted glass on scroll
 */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Industries", href: "#industries" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[oklch(0.07_0.005_285/0.92)] backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_24px_oklch(0_0_0/0.4)]"
            : "bg-transparent"
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-[oklch(0.62_0.26_295)] flex items-center justify-center shadow-[0_0_16px_oklch(0.62_0.26_295/0.5)] group-hover:shadow-[0_0_24px_oklch(0.62_0.26_295/0.7)] transition-shadow duration-300">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 12L6 4L10 9L12 6L14 12H2Z" fill="white" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-display font-700 text-lg text-white tracking-tight" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
                Launch<span className="text-[oklch(0.62_0.26_295)]">Craft</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="nav-link text-sm font-medium text-white/60 hover:text-white transition-colors duration-200 pb-0.5"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://wa.me/60179894164?text=Hi%20LaunchCraft%2C%20I%27d%20like%20to%20discuss%20a%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[oklch(0.62_0.26_295)] text-white text-sm font-semibold hover:bg-[oklch(0.68_0.26_295)] transition-all duration-200 shadow-[0_0_20px_oklch(0.62_0.26_295/0.35)] hover:shadow-[0_0_28px_oklch(0.62_0.26_295/0.5)]"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Book a Call
              </a>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-white/70 hover:text-white transition-colors p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="fixed top-16 left-0 right-0 z-40 bg-[oklch(0.07_0.005_285/0.97)] backdrop-blur-xl border-b border-white/[0.06] shadow-[0_8px_32px_oklch(0_0_0/0.5)]"
          >
            <div className="container py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.2 }}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="py-3 px-2 text-white/70 hover:text-white text-base font-medium border-b border-white/[0.04] last:border-0 transition-colors"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                href="https://wa.me/60179894164?text=Hi%20LaunchCraft%2C%20I%27d%20like%20to%20discuss%20a%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 btn-press flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[oklch(0.62_0.26_295)] text-white text-sm font-semibold"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Book a Call
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
