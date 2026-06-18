'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiCheckCircle, FiAward, FiTruck, FiShield } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    icon: <FiAward className="w-6 h-6" />,
    title: 'Premium Quality',
    desc: 'Stringent quality checks at every production stage',
  },
  {
    icon: <FiShield className="w-6 h-6" />,
    title: 'FSSAI Certified',
    desc: 'Hygienically processed, food-safe facility',
  },
  {
    icon: <FiTruck className="w-6 h-6" />,
    title: 'Pan India Delivery',
    desc: 'Reliable logistics network across all states',
  },
  {
    icon: <FiCheckCircle className="w-6 h-6" />,
    title: 'Trusted Since 2003',
    desc: 'Over 20 years of excellence in food manufacturing',
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        imageRef.current,
        { x: 60, opacity: 0, scale: 0.95 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      if (highlightsRef.current?.children) {
        gsap.fromTo(
          Array.from(highlightsRef.current.children),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: highlightsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-cream opacity-50 rounded-l-full" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-primary-50 rounded-full opacity-30" />

      <div className="container-custom relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-5 py-2 text-sm font-semibold mb-4">
            <div className="w-2 h-2 rounded-full bg-primary-600" />
            About Shahnai Food Products
          </div>
          <h2 className="section-title text-gray-900 mb-4">
            A Legacy of{' '}
            <span className="text-gradient-green">Quality</span> &{' '}
            <span className="text-gradient-gold">Trust</span>
          </h2>
          <p
            className="text-2xl font-bold text-primary-600 mb-3"
            style={{ fontFamily: "'Noto Sans Devanagari', 'Arial Unicode MS', sans-serif" }}
          >
            20 वर्षों से आपकी सेवा में
          </p>
          <p className="section-subtitle max-w-2xl mx-auto">
            From the heartland of Gorakhpur, Uttar Pradesh, we bring you the finest food products
            crafted with tradition, purity, and modern manufacturing excellence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text Content */}
          <div ref={textRef} style={{ opacity: 0 }}>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-tight">
              Gorakhpur's Trusted Food Manufacturing & Wholesale Hub
            </h3>
            <p className="text-gray-600 font-inter leading-relaxed mb-4">
              Located in Mirzapur, Gorakhpur, Uttar Pradesh,{' '}
              <strong className="text-gray-800">Shahnai Food Products</strong> &{' '}
              <strong className="text-gray-800">Shanker Pyari Industries</strong> have established
              themselves as a trusted name in the food manufacturing industry since 2003.
            </p>
            <p className="text-gray-600 font-inter leading-relaxed mb-6">
              With over 20 years of expertise, we specialize in producing and supplying premium
              quality Boondi Dana, Chana Besan, Chana Sattu, and Pooja Til Oil under our trusted
              brands — <strong className="text-primary-600">Shahnai</strong>,{' '}
              <strong className="text-primary-600">Lazeez</strong>, and{' '}
              <strong className="text-primary-600">Shri Balaji Bhog</strong>.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {[
                'FSSAI Certified Manufacturing Facility',
                'Modern Hygienic Production Line',
                'Quality Control at Every Stage',
                'Reliable Pan-India Distribution Network',
                'Competitive Wholesale & Bulk Pricing',
                'Multiple Brand Variants Available',
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <FiCheckCircle className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{point}</span>
                </div>
              ))}
            </div>

            {/* CEO / MD info */}
            <div className="flex gap-4 mb-8">
              <div className="bg-primary-50 border border-primary-100 rounded-2xl px-5 py-4 text-center flex-1">
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-1">CEO</div>
                <div className="text-gray-900 font-bold">Manoj Agrahari</div>
              </div>
              <div className="bg-gold-50 border border-gold-100 rounded-2xl px-5 py-4 text-center flex-1">
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-1">M.D.</div>
                <div className="text-gray-900 font-bold">Deepak Agrahari</div>
              </div>
            </div>

            <div className="flex gap-6">
              <button
                onClick={() => {
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                Partner With Us
              </button>
              <a
                href="tel:+919670998891"
                className="flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
              >
                <FiCheckCircle className="w-5 h-5" />
                Call Us Now
              </a>
            </div>
          </div>

          {/* Right - Image & Highlights */}
          <div ref={imageRef} style={{ opacity: 0 }} className="relative">
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary-600/20 mb-6">
              <div
                className="h-80 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="glass-card rounded-2xl p-4 inline-block">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                      <FiAward className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-lg">FSSAI Certified</div>
                      <div className="text-white/70 text-sm">Quality Manufacturing Since 2003</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlights Grid */}
            <div ref={highlightsRef} className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-5 shadow-lg shadow-gray-100 border border-gray-100 hover:border-primary-200 hover:shadow-primary-100 transition-all duration-300 card-hover"
                  style={{ opacity: 0 }}
                >
                  <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-3">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h4>
                  <p className="text-gray-500 text-xs font-inter">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Floating badge */}
            <div className="absolute -top-5 -right-5 bg-primary-600 text-white rounded-2xl p-4 shadow-xl shadow-primary-600/30 rotate-6 hover:rotate-0 transition-transform duration-300">
              <div className="text-center">
                <div className="text-2xl font-bold">20+</div>
                <div className="text-xs font-medium opacity-90">Years of Trust</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
