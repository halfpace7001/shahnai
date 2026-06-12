'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FiPackage,
  FiSearch,
  FiSettings,
  FiBox,
  FiTruck,
  FiCheck,
} from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    icon: <FiSearch className="w-7 h-7" />,
    title: 'Raw Material Selection',
    description:
      'We source only the finest raw materials from trusted suppliers. Every batch undergoes initial quality screening before entering our facility.',
    color: 'from-green-400 to-green-600',
    bgLight: 'bg-green-50',
    textColor: 'text-green-600',
  },
  {
    number: '02',
    icon: <FiCheck className="w-7 h-7" />,
    title: 'Quality Inspection',
    description:
      'Our dedicated quality control team conducts thorough testing of raw materials for purity, contamination, and nutritional parameters.',
    color: 'from-blue-400 to-blue-600',
    bgLight: 'bg-blue-50',
    textColor: 'text-blue-600',
  },
  {
    number: '03',
    icon: <FiSettings className="w-7 h-7" />,
    title: 'Processing',
    description:
      'State-of-the-art machinery processes our products under hygienic conditions, maintaining nutritional value while ensuring consistency.',
    color: 'from-amber-400 to-amber-600',
    bgLight: 'bg-amber-50',
    textColor: 'text-amber-600',
  },
  {
    number: '04',
    icon: <FiBox className="w-7 h-7" />,
    title: 'Packaging',
    description:
      'Products are packaged in food-grade, tamper-proof containers available in multiple sizes to suit retail, wholesale, and bulk requirements.',
    color: 'from-purple-400 to-purple-600',
    bgLight: 'bg-purple-50',
    textColor: 'text-purple-600',
  },
  {
    number: '05',
    icon: <FiTruck className="w-7 h-7" />,
    title: 'Distribution',
    description:
      'Our efficient logistics network ensures timely delivery across India. We maintain proper storage conditions throughout the supply chain.',
    color: 'from-rose-400 to-rose-600',
    bgLight: 'bg-rose-50',
    textColor: 'text-rose-600',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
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

      // Animate the connecting line
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top' },
          {
            scaleY: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stepsRef.current,
              start: 'top 70%',
              end: 'bottom 80%',
              scrub: true,
            },
          }
        );
      }

      // Stagger steps
      if (stepsRef.current?.children) {
        const stepElements = Array.from(stepsRef.current.children);
        stepElements.forEach((step, i) => {
          const isEven = i % 2 === 0;
          gsap.fromTo(
            step,
            {
              x: isEven ? -80 : 80,
              opacity: 0,
            },
            {
              x: 0,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-padding bg-white relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 via-white to-gold-50/20" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-20" style={{ opacity: 0 }}>
          <div className="inline-flex items-center gap-2 bg-gold-50 text-gold-600 rounded-full px-5 py-2 text-sm font-semibold mb-4"
            style={{ color: '#a07010', background: '#fef9e7' }}>
            <FiPackage className="w-4 h-4" />
            Our Manufacturing Process
          </div>
          <h2 className="section-title text-gray-900 mb-4">
            From Farm to{' '}
            <span className="text-gradient-gold">Your Doorstep</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A rigorous 5-step process ensures every product that leaves our facility
            meets the highest standards of quality, safety, and consistency.
          </p>
        </div>

        {/* Timeline */}
        <div ref={stepsRef} className="relative max-w-5xl mx-auto">
          {/* Center line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-gold to-primary-200 -translate-x-1/2 rounded-full" />
          <div
            ref={lineRef}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 via-gold to-accent -translate-x-1/2 rounded-full origin-top"
            style={{ transform: 'scaleY(0)' }}
          />

          {steps.map((step, i) => (
            <div
              key={i}
              className={`relative flex items-center gap-8 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col md:flex-row`}
              style={{ opacity: 0 }}
            >
              {/* Card */}
              <div className={`w-full md:w-5/12 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 card-hover group">
                  <div className={`inline-flex items-center gap-2 ${step.bgLight} rounded-xl px-3 py-1.5 mb-4 ${
                    i % 2 === 0 ? 'md:float-right' : ''
                  }`}>
                    <span className={`${step.textColor} font-bold text-xs`}>STEP {step.number}</span>
                  </div>
                  <div className="clear-both">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 font-inter text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>

              {/* Center icon */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center shadow-xl ring-4 ring-white`}
                >
                  {step.icon}
                </div>
              </div>

              {/* Mobile icon */}
              <div className={`md:hidden flex items-center gap-3 w-full ${i % 2 === 0 ? '' : 'flex-row-reverse'}`}>
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center shadow-lg flex-shrink-0`}
                >
                  {step.icon}
                </div>
                <div className="flex-1 h-0.5 bg-gradient-to-r from-gray-200 to-transparent" />
              </div>

              {/* Empty space for alternating layout */}
              <div className="hidden md:block w-5/12" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
