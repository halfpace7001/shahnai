'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowRight, FiPhone, FiMail } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.children ? Array.from(sectionRef.current.children) : [],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-hero">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div ref={sectionRef} className="container-custom relative z-10 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 text-white/80 text-sm font-semibold mb-6">
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          Ready to Partner With Us?
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-poppins leading-tight mb-4 max-w-4xl mx-auto">
          Looking for a Reliable{' '}
          <span className="text-gradient-gold">Wholesale</span> Food Supplier?
        </h2>

        <p
          className="text-xl text-gold-300 font-bold mb-3"
          style={{ fontFamily: "'Noto Sans Devanagari', 'Arial Unicode MS', sans-serif" }}
        >
          शहनाई का वादा — शुद्ध खाइए, स्वस्थ रहिए
        </p>

        <p className="text-lg text-white/80 font-inter mb-10 max-w-2xl mx-auto leading-relaxed">
          Join 500+ businesses across India who trust <strong>Shahnai Food Products</strong> for premium
          quality food products with competitive wholesale pricing and reliable delivery.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            onClick={() => {
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-gold text-base px-10 py-4 shine-effect"
          >
            Request a Quote
            <FiArrowRight className="w-5 h-5" />
          </button>
          <a
            href="https://wa.me/919670998891?text=Hello%20Shahnai%20Food%20Products%2C%20I%20would%20like%20to%20know%20more%20about%20your%20wholesale%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-base px-10 py-4"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Contact on WhatsApp
          </a>
        </div>

        {/* Quick contact */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-white/70">
          <a
            href="tel:+919670998891"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <FiPhone className="w-4 h-4" />
            +91 96709 98891
          </a>
          <div className="w-px h-6 bg-white/20 hidden sm:block" />
          <a
            href="tel:+919415139101"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <FiPhone className="w-4 h-4" />
            +91 94151 39101
          </a>
          <div className="w-px h-6 bg-white/20 hidden sm:block" />
          <a
            href="mailto:industriesshankerpyari2020@gmail.com"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <FiMail className="w-4 h-4" />
            industriesshankerpyari2020@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
