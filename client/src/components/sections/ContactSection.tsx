/**
 * ContactSection — LaunchCraft
 * Design: WhatsApp as primary CTA, contact form as secondary
 * Two-column: left info + WhatsApp, right form
 */
import { useState } from "react";
import { MessageCircle, Mail, Phone, MapPin, ArrowRight, Send } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const WA_URL = "https://wa.me/60179894164?text=Hi%20LaunchCraft%2C%20I%27d%20like%20to%20discuss%20a%20website%20project.";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, connect to a backend or form service
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="glow-orb w-[600px] h-[600px] top-1/2 left-0 -translate-y-1/2 opacity-15" />
      <div className="container relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-[oklch(0.62_0.26_295)] tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Get in Touch
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Ready to launch a website{" "}
              <span className="gradient-text">that works?</span>
            </h2>
            <p className="text-white/45 max-w-xl mx-auto text-base" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Let's build something your customers will remember.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 max-w-5xl mx-auto">
          {/* Left: WhatsApp primary + contact info */}
          <ScrollReveal direction="left">
            <div className="flex flex-col gap-6">
              {/* WhatsApp CTA Card */}
              <div className="rounded-2xl p-7 border border-[#25D366]/20 bg-[#25D366]/[0.04] hover:bg-[#25D366]/[0.07] transition-colors duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.3)]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base" style={{ fontFamily: 'Syne, sans-serif' }}>Chat on WhatsApp</h3>
                    <p className="text-white/45 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>Fastest way to reach us</p>
                  </div>
                </div>
                <p className="text-white/55 text-sm leading-relaxed mb-5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Send us a message on WhatsApp and we'll get back to you quickly. No forms, no waiting — just a real conversation.
                </p>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#20c25e] transition-all duration-200 shadow-[0_0_20px_rgba(37,211,102,0.3)]"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>

              {/* Contact info */}
              <div className="glass-card rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[oklch(0.62_0.26_295/0.1)] flex items-center justify-center">
                    <Phone size={15} className="text-[oklch(0.62_0.26_295)]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>Phone / WhatsApp</p>
                    <p className="text-white text-sm font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>+60 17-989 4164</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[oklch(0.62_0.26_295/0.1)] flex items-center justify-center">
                    <Mail size={15} className="text-[oklch(0.62_0.26_295)]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>Email</p>
                    <p className="text-white text-sm font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>ibraheemmir1738@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[oklch(0.62_0.26_295/0.1)] flex items-center justify-center">
                    <MapPin size={15} className="text-[oklch(0.62_0.26_295)]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>Location</p>
                    <p className="text-white text-sm font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>Kuala Lumpur, Malaysia</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Contact Form */}
          <ScrollReveal direction="right">
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-white font-bold text-xl mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                Send us a message
              </h3>
              <p className="text-white/40 text-sm mb-7" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Prefer email? Fill in the form and we'll be in touch.
              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[oklch(0.62_0.26_295/0.15)] flex items-center justify-center mx-auto mb-4">
                    <Send size={24} className="text-[oklch(0.62_0.26_295)]" />
                  </div>
                  <h4 className="text-white font-bold text-lg mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>Message Sent!</h4>
                  <p className="text-white/50 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    Thanks for reaching out. We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white text-sm placeholder-white/25 focus:outline-none focus:border-[oklch(0.62_0.26_295/0.5)] focus:bg-white/[0.07] transition-all duration-200"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        Business Name
                      </label>
                      <input
                        type="text"
                        name="business"
                        value={form.business}
                        onChange={handleChange}
                        placeholder="Your Business"
                        className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white text-sm placeholder-white/25 focus:outline-none focus:border-[oklch(0.62_0.26_295/0.5)] focus:bg-white/[0.07] transition-all duration-200"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white text-sm placeholder-white/25 focus:outline-none focus:border-[oklch(0.62_0.26_295/0.5)] focus:bg-white/[0.07] transition-all duration-200"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+60 12 345 6789"
                        className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white text-sm placeholder-white/25 focus:outline-none focus:border-[oklch(0.62_0.26_295/0.5)] focus:bg-white/[0.07] transition-all duration-200"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs font-medium mb-1.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      Project Details *
                    </label>
                    <textarea
                      name="details"
                      required
                      value={form.details}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your business and what you're looking to achieve with your website..."
                      className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white text-sm placeholder-white/25 focus:outline-none focus:border-[oklch(0.62_0.26_295/0.5)] focus:bg-white/[0.07] transition-all duration-200 resize-none"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-press flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[oklch(0.62_0.26_295)] text-white font-semibold text-sm hover:bg-[oklch(0.68_0.26_295)] transition-all duration-200 shadow-[0_0_20px_oklch(0.62_0.26_295/0.25)]"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Schedule My Call
                    <ArrowRight size={15} />
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
