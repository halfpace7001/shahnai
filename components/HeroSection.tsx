'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowRight, FiPlay } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 5, suffix: '+', label: 'Product Categories' },
  { value: 500, suffix: '+', label: 'Wholesale Partners' },
  { value: 10, suffix: 'K+', label: 'Product Deliveries' },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const bgCircle1Ref = useRef<HTMLDivElement>(null);
  const bgCircle2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance timeline
      const tl = gsap.timeline({ delay: 0.5 });

      tl.fromTo(
        titleRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' }
      )
        .fromTo(
          subtitleRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
          '-=0.7'
        )
        .fromTo(
          buttonsRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.6'
        )
        .fromTo(
          statsRef.current?.children ? Array.from(statsRef.current.children) : [],
          { y: 40, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
          },
          '-=0.4'
        );

      // Floating background circles
      gsap.to(bgCircle1Ref.current, {
        y: -30,
        x: 20,
        rotation: 10,
        duration: 8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      gsap.to(bgCircle2Ref.current, {
        y: 20,
        x: -15,
        rotation: -8,
        duration: 6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1,
      });

      // Counter animation for stats
      const counters = statsRef.current?.querySelectorAll('.counter-value');
      counters?.forEach((counter, i) => {
        const target = stats[i].value;
        gsap.fromTo(
          counter,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2.5,
            delay: 1.5 + i * 0.2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            onUpdate: function () {
              const el = counter as HTMLElement;
              el.innerText = Math.round(parseFloat(el.innerText)).toString();
            },
          }
        );
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/80 to-primary-700/70" />

        {/* Animated background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1920&q=80')`,
          }}
        />

        {/* Floating decorative circles */}
        <div
          ref={bgCircle1Ref}
          className="absolute top-20 right-10 w-96 h-96 rounded-full bg-gold/10 blur-3xl"
        />
        <div
          ref={bgCircle2Ref}
          className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-accent/10 blur-3xl"
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="particle absolute"
          style={{
            width: `${Math.random() * 20 + 8}px`,
            height: `${Math.random() * 20 + 8}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 1.2}s`,
            animationDuration: `${Math.random() * 4 + 4}s`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 container-custom text-center pt-24 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5 text-white/90 text-sm font-medium mb-8">
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          Trusted Food Manufacturer Since 2009
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>

        {/* Main Headline */}
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-poppins leading-tight mb-6 max-w-5xl mx-auto"
          style={{ opacity: 0 }}
        >
          Trusted Food{' '}
          <span className="text-gradient-gold">Manufacturing</span> &
          <br />
          Wholesale Solutions
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-lg md:text-xl lg:text-2xl text-white/80 font-inter leading-relaxed mb-10 max-w-3xl mx-auto"
          style={{ opacity: 0 }}
        >
          Premium Til Oil, Laddu Dana, Namkeen, Besan and Imported Dates for
          Distributors, Retailers and Wholesalers Across India.
        </p>

        {/* Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          style={{ opacity: 0 }}
        >
          <button
            onClick={() => handleScrollToSection('#contact')}
            className="btn-gold text-base px-10 py-4 shine-effect"
          >
            Get Wholesale Pricing
            <FiArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleScrollToSection('#about')}
            className="btn-outline text-base px-10 py-4"
          >
            <FiPlay className="w-5 h-5" />
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl px-6 py-6 text-center"
              style={{ opacity: 0 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-white font-poppins mb-1">
                <span className="counter-value">{stat.value}</span>
                <span className="text-gold">{stat.suffix}</span>
              </div>
              <div className="text-white/70 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
        <span className="text-xs font-medium tracking-widest uppercase">Scroll Down</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-2.5 bg-white/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
