'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FiZap,
  FiShield,
  FiDollarSign,
  FiTruck,
  FiUsers,
  FiCheckSquare,
  FiClock,
  FiStar,
} from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <FiZap className="w-7 h-7" />,
    title: 'Modern Manufacturing Unit',
    description:
      'State-of-the-art production facility with latest machinery and technology for consistent quality output.',
    color: '#0D5C3A',
    bgColor: 'rgba(13, 92, 58, 0.1)',
  },
  {
    icon: <FiStar className="w-7 h-7" />,
    title: 'Premium Quality Products',
    description:
      'Every product undergoes multiple quality checks ensuring you receive only the finest grade materials.',
    color: '#D4A017',
    bgColor: 'rgba(212, 160, 23, 0.1)',
  },
  {
    icon: <FiDollarSign className="w-7 h-7" />,
    title: 'Competitive Wholesale Pricing',
    description:
      'Best-in-market pricing for bulk orders with flexible payment terms for long-term wholesale partners.',
    color: '#FF8C00',
    bgColor: 'rgba(255, 140, 0, 0.1)',
  },
  {
    icon: <FiCheckSquare className="w-7 h-7" />,
    title: 'Bulk Order Capability',
    description:
      'Equipped to handle large-scale orders with consistent supply to meet your growing business demands.',
    color: '#7C3AED',
    bgColor: 'rgba(124, 58, 237, 0.1)',
  },
  {
    icon: <FiTruck className="w-7 h-7" />,
    title: 'Fast Pan-India Distribution',
    description:
      'Efficient logistics network ensures timely delivery across all states and union territories of India.',
    color: '#0D5C3A',
    bgColor: 'rgba(13, 92, 58, 0.1)',
  },
  {
    icon: <FiUsers className="w-7 h-7" />,
    title: 'Trusted Supplier Network',
    description:
      'Partnered with 500+ distributors, retailers, and wholesalers who rely on our consistent quality.',
    color: '#D4A017',
    bgColor: 'rgba(212, 160, 23, 0.1)',
  },
  {
    icon: <FiShield className="w-7 h-7" />,
    title: 'Hygienic Processing',
    description:
      'FSSAI certified facility with strict hygiene protocols ensuring food-safe production at all times.',
    color: '#059669',
    bgColor: 'rgba(5, 150, 105, 0.1)',
  },
  {
    icon: <FiClock className="w-7 h-7" />,
    title: 'Reliable Logistics',
    description:
      'Dedicated supply chain management with real-time tracking and on-time delivery commitment.',
    color: '#DC2626',
    bgColor: 'rgba(220, 38, 38, 0.1)',
  },
];

const partners = [
  { label: 'Distributors', icon: '🏭', count: '100+' },
  { label: 'Retailers', icon: '🏪', count: '200+' },
  { label: 'Supermarkets', icon: '🛒', count: '50+' },
  { label: 'Sweet Shops', icon: '🍬', count: '150+' },
  { label: 'Hotels', icon: '🏨', count: '75+' },
  { label: 'Restaurants', icon: '🍽️', count: '120+' },
  { label: 'Food Manufacturers', icon: '🏗️', count: '30+' },
  { label: 'Grocery Chains', icon: '🛍️', count: '40+' },
];

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const partnersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      if (featuresRef.current?.children) {
        gsap.fromTo(
          Array.from(featuresRef.current.children),
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: {
              amount: 0.8,
              from: 'start',
              grid: 'auto',
            },
            scrollTrigger: {
              trigger: featuresRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (partnersRef.current?.children) {
        gsap.fromTo(
          Array.from(partnersRef.current.children),
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'back.out(1.7)',
            stagger: 0.08,
            scrollTrigger: {
              trigger: partnersRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="section-padding bg-gradient-to-b from-white to-cream relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-gold-50/50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-60" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-primary-50/50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-60" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16" style={{ opacity: 0 }}>
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-5 py-2 text-sm font-semibold mb-4">
            <FiStar className="w-4 h-4" />
            Why Choose Shahnai
          </div>
          <h2 className="section-title text-gray-900 mb-4">
            Your{' '}
            <span className="text-gradient-green">Trusted Partner</span> in
            <br />
            Food Manufacturing
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            We combine traditional expertise with modern technology to deliver
            unmatched quality, reliability, and value to our wholesale partners.
          </p>
        </div>

        {/* Features Grid */}
        <div
          ref={featuresRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md shadow-gray-100 border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 card-hover group cursor-default"
              style={{ opacity: 0 }}
            >
              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: feature.bgColor,
                  color: feature.color,
                }}
              >
                {feature.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-base leading-tight">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm font-inter leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Partner Types */}
        <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
              backgroundSize: '32px 32px',
            }}
          />
          <div className="relative z-10">
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Who We Serve
              </h3>
              <p className="text-white/70 font-inter max-w-lg mx-auto">
                We are the preferred wholesale food supplier for a wide range of businesses
                across India.
              </p>
            </div>
            <div
              ref={partnersRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {partners.map((partner, i) => (
                <div
                  key={i}
                  className="glass-card rounded-2xl p-5 text-center hover:bg-white/15 transition-all duration-300 card-hover cursor-default"
                  style={{ opacity: 0 }}
                >
                  <div className="text-3xl mb-2">{partner.icon}</div>
                  <div className="text-white font-bold text-lg mb-0.5">{partner.count}</div>
                  <div className="text-white/70 text-xs font-medium">{partner.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
