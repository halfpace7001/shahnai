'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Rajesh Kumar Gupta',
    role: 'Owner, Gupta General Store',
    location: 'Gorakhpur, UP',
    rating: 5,
    text: "Shahnai Pvt Ltd has been our trusted supplier for til oil and namkeen for over 5 years. The quality is consistently excellent and delivery is always on time. Their wholesale pricing is the best in the market.",
    avatar: 'RG',
    color: '#0D5C3A',
  },
  {
    name: 'Mohammad Faraz',
    role: 'Wholesale Distributor',
    location: 'Lucknow, UP',
    rating: 5,
    text: "The imported dates from Shahnai are of outstanding quality. My customers love them and always come back for more. The wholesale rates are very competitive and the packaging is excellent.",
    avatar: 'MF',
    color: '#D4A017',
  },
  {
    name: 'Sunita Devi',
    role: 'Owner, Soni Sweet Shop',
    location: 'Varanasi, UP',
    rating: 5,
    text: "We have been buying laddu dana and besan from Shahnai for our sweet shop. The quality is top-notch and our customers can taste the difference. Highly recommend their products to all mithai shop owners.",
    avatar: 'SD',
    color: '#FF8C00',
  },
  {
    name: 'Vivek Agarwal',
    role: 'Supermarket Chain Owner',
    location: 'Allahabad, UP',
    rating: 5,
    text: "Shahnai's til oil has become one of our top-selling products. Their bulk packaging options and flexible ordering are perfect for our chain of supermarkets. A truly reliable wholesale partner.",
    avatar: 'VA',
    color: '#7C3AED',
  },
  {
    name: 'Priya Sharma',
    role: 'Restaurant Owner',
    location: 'Ayodhya, UP',
    rating: 5,
    text: "The commercial besan from Shahnai is perfect for our restaurant's needs. Consistent quality, reasonable pricing, and prompt delivery every time. We have been very satisfied customers for 3 years.",
    avatar: 'PS',
    color: '#DC2626',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const slideRef = useRef<HTMLDivElement>(null);

  const goTo = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);

    gsap.to(slideRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        setCurrent(index);
        gsap.fromTo(
          slideRef.current,
          { opacity: 0, y: -20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power2.out',
            onComplete: () => setIsAnimating(false),
          }
        );
      },
    });
  };

  const prev = () => goTo(current === 0 ? testimonials.length - 1 : current - 1);
  const next = () => goTo(current === testimonials.length - 1 ? 0 : current + 1);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [current]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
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

  const t = testimonials[current];

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-cream relative overflow-hidden"
      style={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-gold-50/30" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white text-gold rounded-full px-5 py-2 text-sm font-semibold mb-4 shadow-sm"
            style={{ color: '#a07010' }}>
            <FiStar className="w-4 h-4 fill-current" />
            Customer Testimonials
          </div>
          <h2 className="section-title text-gray-900 mb-4">
            What Our{' '}
            <span className="text-gradient-gold">Partners</span> Say
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Trusted by hundreds of businesses across Uttar Pradesh and beyond.
          </p>
        </div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto">
          <div ref={slideRef} className="testimonial-card relative">
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(t.rating)].map((_, i) => (
                <FiStar key={i} className="w-5 h-5 text-gold fill-current" style={{ color: '#D4A017' }} />
              ))}
            </div>

            {/* Quote */}
            <p className="text-gray-700 font-inter text-lg leading-relaxed mb-8 italic">
              "{t.text}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                style={{ backgroundColor: t.color }}
              >
                {t.avatar}
              </div>
              <div>
                <div className="font-bold text-gray-900 text-lg">{t.name}</div>
                <div className="text-gray-500 text-sm font-inter">{t.role}</div>
                <div className="text-primary-600 text-sm font-medium">📍 {t.location}</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg hover:bg-primary-50 text-primary-600 flex items-center justify-center transition-all duration-300 hover:-translate-x-1"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-8 h-3 bg-primary-600'
                      : 'w-3 h-3 bg-gray-300 hover:bg-primary-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg hover:bg-primary-50 text-primary-600 flex items-center justify-center transition-all duration-300 hover:translate-x-1"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mini testimonial cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {testimonials.slice(0, 4).map((t, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`p-4 rounded-2xl text-left transition-all duration-300 ${
                i === current
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                  : 'bg-white hover:bg-primary-50 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ backgroundColor: i === current ? 'rgba(255,255,255,0.3)' : t.color }}
                >
                  {t.avatar}
                </div>
                <div className={`text-xs font-semibold truncate ${i === current ? 'text-white' : 'text-gray-900'}`}>
                  {t.name.split(' ')[0]}
                </div>
              </div>
              <div className={`text-xs font-inter line-clamp-2 ${i === current ? 'text-white/80' : 'text-gray-500'}`}>
                {t.text.slice(0, 60)}...
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
