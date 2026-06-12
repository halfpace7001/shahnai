'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiPackage, FiStar, FiArrowRight, FiChevronDown, FiChevronUp } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: string;
  name: string;
  emoji: string;
  description: string;
  imageUrl: string;
  bgColor: string;
  accentColor: string;
  variants: string[];
  applications: string[];
  features: string[];
  badge?: string;
}

const products: Product[] = [
  {
    id: 'til-oil',
    name: 'Til Oil (Sesame Oil)',
    emoji: '🫙',
    description:
      'Pure, hygienically extracted sesame oil available in multiple packaging sizes for retail and wholesale.',
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80',
    bgColor: 'from-amber-50 to-yellow-50',
    accentColor: 'bg-amber-500',
    variants: ['200 ml', '500 ml', '1 Litre', '2 Litre', '5 Litre', 'Bulk Packaging'],
    applications: ['Cooking', 'Deep Frying', 'Flavoring', 'Export'],
    features: ['100% Pure', 'Cold Pressed', 'No Additives', 'High Quality'],
    badge: 'Best Seller',
  },
  {
    id: 'laddu-dana',
    name: 'Laddu Dana',
    emoji: '🟡',
    description:
      'Premium quality laddu dana in multiple variants for sweet shops, prasad, and food manufacturers.',
    imageUrl: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&q=80',
    bgColor: 'from-orange-50 to-amber-50',
    accentColor: 'bg-orange-500',
    variants: ['Mota Laddu Dana', 'Medium Laddu Dana', 'Patla Laddu Dana'],
    applications: ['Sweets', 'Prasad', 'Food Manufacturing', 'Mithai Shops'],
    features: ['Premium Grade', 'Uniform Size', 'Hygienic Processing', 'Bulk Available'],
  },
  {
    id: 'namkeen',
    name: 'Namkeen Range',
    emoji: '🥜',
    description:
      'Crunchy and flavorful namkeens crafted with premium spices and quality ingredients.',
    imageUrl: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600&q=80',
    bgColor: 'from-red-50 to-orange-50',
    accentColor: 'bg-red-500',
    variants: ['Aloo Bhujia', 'Mixture', 'Sev', 'Chana Mix', 'Special Namkeen'],
    applications: ['Retail', 'Wholesale', 'Hotels', 'Restaurants'],
    features: ['Fresh & Crunchy', 'Premium Spices', 'Hygienic Packaging', 'Extended Shelf Life'],
  },
  {
    id: 'besan',
    name: 'Besan (Gram Flour)',
    emoji: '🌾',
    description:
      'Finely milled gram flour in multiple grades for sweets, snacks, restaurants, and food manufacturing.',
    imageUrl: 'https://images.unsplash.com/photo-1599360889420-da1afaba9edc?w=600&q=80',
    bgColor: 'from-yellow-50 to-lime-50',
    accentColor: 'bg-yellow-600',
    variants: ['Fine Besan', 'Standard Besan', 'Commercial Besan'],
    applications: ['Sweets', 'Snacks', 'Restaurants', 'Manufacturing'],
    features: ['Finely Milled', 'High Protein', 'No Preservatives', 'Bulk Supply'],
  },
  {
    id: 'dates',
    name: 'Premium Imported Dates',
    emoji: '🌴',
    description:
      'Directly imported premium quality dates from Dubai for wholesale distribution across India.',
    imageUrl: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&q=80',
    bgColor: 'from-amber-50 to-brown-50',
    accentColor: 'bg-amber-800',
    variants: ['Medjool Dates', 'Ajwa Dates', 'Sukkari Dates', 'Safawi Dates'],
    applications: ['Retail', 'Gifting', 'Hotels', 'Supermarkets'],
    features: ['Directly from Dubai', 'Premium Quality', 'Fresh Import', 'Wholesale Available'],
    badge: 'Imported',
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      className="product-card group"
      style={{ opacity: 0 }}
    >
      {/* Image */}
      <div className={`relative h-52 bg-gradient-to-br ${product.bgColor} overflow-hidden`}>
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url('${product.imageUrl}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 bg-gold text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            ⭐ {product.badge}
          </div>
        )}

        {/* Emoji overlay */}
        <div className="absolute top-4 right-4 text-4xl">{product.emoji}</div>

        {/* Product name on image */}
        <div className="absolute bottom-4 left-4">
          <h3 className="text-white font-bold text-xl font-poppins shadow-sm">{product.name}</h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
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

        {/* Variants toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center justify-between w-full text-left py-3 border-t border-gray-100 text-gray-700 font-semibold text-sm hover:text-primary-600 transition-colors"
        >
          <span>Available Variants ({product.variants.length})</span>
          {expanded ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
        </button>

        {expanded && (
          <div className="flex flex-wrap gap-2 mt-3 mb-4">
            {product.variants.map((v, i) => (
              <span
                key={i}
                className="bg-gray-50 border border-gray-200 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-lg"
              >
                {v}
              </span>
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
      // Header animation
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

      // Product cards stagger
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
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-50 rounded-full opacity-50" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gold-50/30 rounded-full opacity-50" />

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
            From pure sesame oil to premium imported dates — we supply only the finest
            quality products to distributors, retailers, and manufacturers across India.
          </p>
        </div>

        {/* Products Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
                  backgroundSize: '32px 32px',
                }}
              />
            </div>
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
                  href="https://wa.me/918081585715?text=Hello%20Shahnai%20Pvt%20Ltd%2C%20I%20would%20like%20to%20know%20more%20about%20your%20wholesale%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  WhatsApp Us Now
                </a>
                <a href="tel:+918081585715" className="btn-outline">
                  Call: +91 80815 85715
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
