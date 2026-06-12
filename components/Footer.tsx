'use client';

import Link from 'next/link';
import { FiPhone, FiMail, FiMapPin, FiInstagram, FiFacebook } from 'react-icons/fi';

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Manufacturing Process', href: '#process' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact Us', href: '#contact' },
];

const productLinks = [
  { label: 'Til Oil (Sesame Oil)', href: '#products' },
  { label: 'Laddu Dana', href: '#products' },
  { label: 'Namkeen Range', href: '#products' },
  { label: 'Besan (Gram Flour)', href: '#products' },
  { label: 'Premium Imported Dates', href: '#products' },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-950 text-white">
      {/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl font-poppins">S</span>
              </div>
              <div>
                <div className="font-bold text-xl text-white">Shahnai</div>
                <div className="text-xs text-gold tracking-widest uppercase">Pvt Ltd</div>
              </div>
            </div>
            <p className="text-gray-400 font-inter text-sm leading-relaxed mb-6">
              A trusted food manufacturing and wholesale distribution company from Gorakhpur,
              Uttar Pradesh. Supplying premium quality food products across India since 2009.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/shahnai_brand"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 hover:-translate-y-1"
                aria-label="Instagram"
              >
                <FiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/shahnai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:-translate-y-1"
                aria-label="Facebook"
              >
                <FiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/918081585715?text=Hello%20Shahnai%20Pvt%20Ltd%2C%20I%20would%20like%20to%20know%20more%20about%20your%20wholesale%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-1"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-5 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 hover:text-white text-sm font-inter transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1 group"
                  >
                    <span className="text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity">›</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-white mb-5 text-lg">Our Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 hover:text-white text-sm font-inter transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1 group"
                  >
                    <span className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" style={{color: '#D4A017'}}>›</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-5 text-lg">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <p className="text-gray-400 text-sm font-inter leading-relaxed">
                  Mirzapur, Godiyana,<br />
                  Gorakhpur, Uttar Pradesh<br />
                  – 273005, India
                </p>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a
                  href="tel:+918081585715"
                  className="text-gray-400 hover:text-white text-sm font-inter transition-colors"
                >
                  +91 80815 85715
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a
                  href="mailto:shahnai_brand@gmail.com"
                  className="text-gray-400 hover:text-white text-sm font-inter transition-colors"
                >
                  shahnai_brand@gmail.com
                </a>
              </li>
            </ul>

            {/* Map embed */}
            <div className="mt-5 rounded-xl overflow-hidden border border-gray-800 h-36">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14335.897!2d83.3668!3d26.7606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3991446a000000000%3A0x0!2sGorakhpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1634567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shahnai Location"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm font-inter">
            © 2026 Shahnai Pvt Ltd. All Rights Reserved.
          </p>
          <p className="text-gray-600 text-xs font-inter">
            Designed with ❤️ for premium food excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
