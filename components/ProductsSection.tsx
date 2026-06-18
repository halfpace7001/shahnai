'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiPackage, FiStar, FiArrowRight, FiChevronDown, FiChevronUp } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: string;
  name: string;
  hindiName?: string;
  emoji: string;
  description: string;
  imageUrl: string;
  bgColor: string;
  accentColor: string;
  variants: string[];
  packingSizes: string[];
  features: string[];
  badge?: string;
  brands: string[];
}

const products: Product[] = [
  {
    id: 'boondi-dana',
    name: 'Boondi Dana',
    emoji: '🟡',
    description:
      'Premium quality Boondi Dana for making crispy ladoos, prasad, and sweets. Available in multiple variants under Shahnai Gold and Lazeez Gold brands.',
    imageUrl: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&q=80',
    bgColor: 'from-amber-50 to-orange-50',
    accentColor: 'bg-amber-500',
    brands: ['Shahnai Gold', 'Lazeez Gold'],
    packingSizes: ['5 Kg', '25 Kg', '50 Kg'],
    variants: ['Shahnai Gold Boondi Dana', 'Lazeez Gold Boondi Dana'],
    features: ['Premium Grade', 'Uniform Size', 'Hygienic Processing', 'Bulk Available'],
    badge: 'Best Seller',
  },
  {
    id: 'chana-besan',
    name: 'Chana Besan',
    hindiName: 'चना बेसन',
    emoji: '🌾',
    description:
      'Finely milled 100% pure gram flour for making pakoras, sweets, and snacks. Available under Shri Balaji Bhog and Lazeez brands.',
    imageUrl: 'https://images.unsplash.com/photo-1599360889420-da1afaba9edc?w=600&q=80',
    bgColor: 'from-yellow-50 to-amber-50',
    accentColor: 'bg-yellow-600',
    brands: ['Shri Balaji Bhog', 'Lazeez'],
    packingSizes: ['200g', '500g', '1 kg', '5 kg', '30 kg', '40 kg'],
    variants: ['Shri Balaji Bhog Chana Besan', 'Lazeez Chana Besan'],
    features: ['100% Chana Dal', 'Finely Milled', 'No Preservatives', 'Pure Hai Best Hai'],
  },
  {
    id: 'chana-sattu',
    name: 'Chana Sattu',
    hindiName: 'चना सत्तू',
    emoji: '🫙',
    description:
      'Nutritious roasted gram flour — Chana Sattu — made from 100% Chana Dal. Available under the Lazeez brand for retail and wholesale.',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80',
    bgColor: 'from-orange-50 to-yellow-50',
    accentColor: 'bg-orange-500',
    brands: ['Lazeez'],
    packingSizes: ['200g', '500g', '1 kg', '25 kg'],
    variants: ['Lazeez Chana Sattu — Premium Quality'],
    features: ['100% Chana Dal', 'Roasted & Pure', 'High Protein', 'Pure Hai Best Hai'],
  },
  {
    id: 'pooja-til-oil',
    name: 'Pooja Til Oil',
    hindiName: 'पूजा तिल तेल',
    emoji: '🛢️',
    description:
      'Pure sesame (til) oil for cooking, puja, and ayurvedic use. Available in multiple sizes under Pooja Til Oil, Til Vatika, Til Darshan, and other trusted sub-brands.',
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80',
    bgColor: 'from-amber-50 to-yellow-50',
    accentColor: 'bg-amber-600',
    brands: ['Pooja Til Oil', 'Til Vatika', 'Til Darshan', 'Bigbull Sidhi'],
    packingSizes: ['200 ml', '500 ml', '1 Ltr'],
    variants: ['Pooja Til Oil', 'Til Vatika', 'Til Darshan', 'Bigbull Sidhi'],
    features: ['100% Pure', 'Cold Pressed', 'No Additives', 'Cooking & Puja Use'],
    badge: 'Premium',
  },
];

function ProductCard({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="product-card group" style={{ opacity: 0 }}>
      {/* Image */}
      <div className={`relative h-52 bg-gradient-to-br ${product.bgColor} overflow-hidden`}>
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url('${product.imageUrl}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 bg-primary-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            ⭐ {product.badge}
          </div>
        )}

        {/* Emoji overlay */}
        <div className="absolute top-4 right-4 text-4xl">{product.emoji}</div>

        {/* Product name on image */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-xl font-poppins shadow-sm">{product.name}</h3>
          {product.hindiName && (
            <p
              className="text-white/80 text-sm mt-0.5"
              style={{ fontFamily: "'Noto Sans Devanagari', 'Arial Unicode MS', sans-serif" }}
            >
              {product.hindiName}
            </p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Brands */}
        <div className="flex flex-wrap gap-2 mb-3">
          {product.brands.map((brand, i) => (
            <span
              key={i}
              className="bg-gold-50 text-gold-700 border border-gold-200 text-xs font-bold px-3 py-1 rounded-full"
              style={{ color: '#A87C11' }}
            >
              {brand}
            </span>
          ))}
        </div>

        <p className="text-gray-600 font-inter text-sm leading-relaxed mb-4">{product.description}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {product.features.map((feat, i) => (
            <span
              key={i}
              className="bg-primary-50 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full"
            >
              {feat}
            </span>
          ))}
        </div>

        {/* Packing sizes */}
        <div className="mb-3">
          <div className="flex items-center gap-2 text-gray-700 font-semibold text-sm mb-2">
            <FiPackage className="w-4 h-4 text-primary-600" />
            Packing: <span className="text-gray-600 font-normal">{product.packingSizes.join(' · ')}</span>
          </div>
        </div>

        {/* Variants toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center justify-between w-full text-left py-3 border-t border-gray-100 text-gray-700 font-semibold text-sm hover:text-primary-600 transition-colors"
        >
          <span>Available Variants ({product.variants.length})</span>
          {expanded ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
        </button>

        {expanded && (
          <div className="flex flex-col gap-1.5 mt-2 mb-4">
            {product.variants.map((v, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-gray-50 border border-gray-200 text-gray-700 text-xs font-medium px-3 py-2 rounded-lg"
              >
                <div className="w-2 h-2 rounded-full bg-primary-400 flex-shrink-0" />
                {v}
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <button
          onClick={() => {
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-full mt-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg hover:shadow-primary-600/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 text-sm shine-effect"
        >
          Get Wholesale Price
          <FiArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function ProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      if (gridRef.current?.children) {
        gsap.fromTo(
          Array.from(gridRef.current.children),
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: gridRef.current,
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
    <section
      id="products"
      ref={sectionRef}
      className="section-padding bg-gradient-to-b from-cream to-white relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 via-gold to-accent" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-50 rounded-full opacity-40" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gold-50/30 rounded-full opacity-40" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16" style={{ opacity: 0 }}>
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-5 py-2 text-sm font-semibold mb-4">
            <FiPackage className="w-4 h-4" />
            Our Product Range
          </div>
          <h2 className="section-title text-gray-900 mb-4">
            Premium Products for{' '}
            <span className="text-gradient-green">Wholesale</span> &{' '}
            <span className="text-gradient-gold">Distribution</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            From pure Til Oil to premium Boondi Dana — we supply only the finest quality products
            to distributors, retailers, and manufacturers across India.
          </p>

          {/* Brand logos row */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            {['Shahnai', 'Lazeez', 'Shri Balaji Bhog', 'Pooja Til Oil'].map((brand) => (
              <span
                key={brand}
                className="bg-white border-2 border-primary-100 text-primary-700 font-bold text-sm px-4 py-2 rounded-full shadow-sm"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-700 to-primary-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
                  backgroundSize: '32px 32px',
                }}
              />
            </div>
            {/* Gold top border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-accent to-gold" />
            <div className="relative z-10">
              <FiStar className="w-10 h-10 text-gold mx-auto mb-4" />
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                Need Custom Packaging or Bulk Orders?
              </h3>
              <p className="text-white/80 mb-6 font-inter max-w-lg mx-auto">
                We offer flexible bulk ordering, custom packaging solutions, and competitive
                wholesale pricing for distributors and large buyers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/919670998891?text=Hello%20Shahnai%20Food%20Products%2C%20I%20would%20like%20to%20know%20more%20about%20your%20wholesale%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  WhatsApp Us Now
                </a>
                <a href="tel:+919670998891" className="btn-outline">
                  Call: +91 96709 98891
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
