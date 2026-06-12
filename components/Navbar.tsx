'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // GSAP entrance animation
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    );

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuRef.current) {
      if (isMobileOpen) {
        gsap.fromTo(
          mobileMenuRef.current,
          { opacity: 0, y: -20, display: 'none' },
          { opacity: 1, y: 0, display: 'block', duration: 0.3, ease: 'power2.out' }
        );
      } else {
        gsap.to(mobileMenuRef.current, {
          opacity: 0,
          y: -20,
          duration: 0.2,
          ease: 'power2.in',
          onComplete: () => {
            if (mobileMenuRef.current) {
              mobileMenuRef.current.style.display = 'none';
            }
          },
        });
      }
    }
  }, [isMobileOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-black/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg group-hover:shadow-primary-600/40 transition-shadow duration-300">
              <span className="text-white font-bold text-xl font-poppins">S</span>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gold animate-pulse-slow" />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-bold text-xl font-poppins tracking-tight transition-colors duration-300 ${
                isScrolled ? 'text-primary-600' : 'text-white'
              }`}
            >
              Shahnai
            </span>
            <span
              className={`text-xs font-medium tracking-widest uppercase transition-colors duration-300 ${
                isScrolled ? 'text-gold' : 'text-gold-300'
              }`}
            >
              Pvt Ltd
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className={`nav-link font-semibold text-sm tracking-wide transition-colors duration-300 ${
                isScrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+918081585715"
            className={`flex items-center gap-2 font-semibold text-sm transition-colors duration-300 ${
              isScrolled ? 'text-primary-600' : 'text-white/90'
            }`}
          >
            <FiPhone className="w-4 h-4" />
            +91 80815 85715
          </a>
          <button
            onClick={() => handleNavClick('#contact')}
            className="btn-gold text-sm px-6 py-3 shine-effect"
          >
            Get Wholesale Pricing
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
            isScrolled ? 'text-primary-600 hover:bg-primary-50' : 'text-white hover:bg-white/10'
          }`}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        style={{ display: 'none' }}
        className="lg:hidden bg-white/98 backdrop-blur-md border-t border-gray-100 shadow-xl"
      >
        <div className="container-custom py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="text-left py-3 px-4 rounded-xl text-gray-700 font-semibold hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
            <a
              href="tel:+918081585715"
              className="flex items-center gap-2 text-primary-600 font-semibold py-2"
            >
              <FiPhone className="w-4 h-4" />
              +91 80815 85715
            </a>
            <button
              onClick={() => handleNavClick('#contact')}
              className="btn-gold justify-center py-3"
            >
              Get Wholesale Pricing
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
