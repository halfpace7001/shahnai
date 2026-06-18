'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useForm } from 'react-hook-form';
import {
  FiUser,
  FiBriefcase,
  FiPhone,
  FiMail,
  FiPackage,
  FiMessageSquare,
  FiSend,
  FiMapPin,
  FiClock,
  FiCheckCircle,
} from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  message: string;
}

const products = [
  'Boondi Dana (Shahnai Gold / Lazeez Gold)',
  'Chana Besan (Shri Balaji Bhog / Lazeez)',
  'Chana Sattu (Lazeez)',
  'Pooja Til Oil',
  'Multiple Products',
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current,
        { x: 60, opacity: 0 },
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
        infoRef.current,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setSubmitted(true);
    reset();

    const message = encodeURIComponent(
      `Hello Shahnai Food Products,\n\nName: ${data.name}\nCompany: ${data.company}\nPhone: ${data.phone}\nEmail: ${data.email}\nProduct Requirement: ${data.product}\nQuantity: ${data.quantity}\nMessage: ${data.message}`
    );
    window.open(`https://wa.me/919670998891?text=${message}`, '_blank');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding bg-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 via-gold to-accent" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-cream rounded-full opacity-60" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-5 py-2 text-sm font-semibold mb-4">
            <FiMail className="w-4 h-4" />
            Get In Touch
          </div>
          <h2 className="section-title text-gray-900 mb-4">
            Start Your{' '}
            <span className="text-gradient-green">Wholesale</span> Journey
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Fill out the form below and our sales team will get back to you within 24 hours
            with the best wholesale pricing.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info */}
          <div ref={infoRef} className="lg:col-span-2 space-y-5" style={{ opacity: 0 }}>
            {/* Info cards */}
            {[
              {
                icon: <FiMapPin className="w-6 h-6 text-primary-600" />,
                title: 'Our Location',
                lines: ['Mirzapur, Gorakhpur,', 'Uttar Pradesh – 273005'],
                action: 'https://maps.google.com/?q=Mirzapur+Gorakhpur+UP+273005',
                actionLabel: 'Get Directions →',
              },
              {
                icon: <FiPhone className="w-6 h-6 text-primary-600" />,
                title: 'Call / WhatsApp',
                lines: ['+91 96709 98891', '+91 94151 39101'],
                action: 'tel:+919670998891',
                actionLabel: 'Call Now →',
              },
              {
                icon: <FiMail className="w-6 h-6 text-primary-600" />,
                title: 'Email Us',
                lines: ['industriesshankerpyari2020@gmail.com'],
                action: 'mailto:industriesshankerpyari2020@gmail.com',
                actionLabel: 'Send Email →',
              },
              {
                icon: <FiClock className="w-6 h-6 text-primary-600" />,
                title: 'Business Hours',
                lines: ['Mon – Sat: 9:00 AM – 7:00 PM', 'Sunday: 10:00 AM – 3:00 PM'],
              },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    {item.lines.map((line, j) => (
                      <p key={j} className="text-gray-600 text-sm font-inter">{line}</p>
                    ))}
                    {item.action && (
                      <a
                        href={item.action}
                        target={item.action.startsWith('http') ? '_blank' : undefined}
                        rel={item.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-primary-600 text-sm font-semibold hover:text-primary-700 mt-1 inline-block"
                      >
                        {item.actionLabel}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14335.897!2d83.3668!3d26.7606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3991446a000000000%3A0x0!2sGorakhpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1634567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shahnai Food Products Location"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div ref={formRef} className="lg:col-span-3" style={{ opacity: 0 }}>
            {submitted ? (
              <div className="bg-primary-50 rounded-3xl p-12 text-center border border-primary-100">
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FiCheckCircle className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary-600 mb-3">Thank You!</h3>
                <p className="text-gray-600 font-inter mb-6">
                  Your inquiry has been submitted. Our sales team will contact you within
                  24 hours. We've also opened WhatsApp for you to connect instantly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-primary"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-100 border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Get Wholesale Pricing Inquiry
                </h3>

                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        {...register('name', { required: 'Name is required' })}
                        type="text"
                        placeholder="Your full name"
                        className={`form-input pl-12 ${errors.name ? 'border-red-400' : ''}`}
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Company Name *
                    </label>
                    <div className="relative">
                      <FiBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        {...register('company', { required: 'Company name is required' })}
                        type="text"
                        placeholder="Your company/shop name"
                        className={`form-input pl-12 ${errors.company ? 'border-red-400' : ''}`}
                      />
                    </div>
                    {errors.company && (
                      <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        {...register('phone', {
                          required: 'Phone is required',
                          pattern: { value: /^[0-9+]{10,13}$/, message: 'Enter valid phone number' },
                        })}
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        className={`form-input pl-12 ${errors.phone ? 'border-red-400' : ''}`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        {...register('email', {
                          pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Enter valid email' },
                        })}
                        type="email"
                        placeholder="your@email.com"
                        className={`form-input pl-12 ${errors.email ? 'border-red-400' : ''}`}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Product */}
                <div className="mb-5">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Product Requirement *
                  </label>
                  <div className="relative">
                    <FiPackage className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                      {...register('product', { required: 'Please select a product' })}
                      className={`form-input pl-12 appearance-none cursor-pointer ${errors.product ? 'border-red-400' : ''}`}
                    >
                      <option value="">Select a product...</option>
                      {products.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                  {errors.product && (
                    <p className="text-red-500 text-xs mt-1">{errors.product.message}</p>
                  )}
                </div>

                {/* Quantity */}
                <div className="mb-5">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Quantity Requirement
                  </label>
                  <input
                    {...register('quantity')}
                    type="text"
                    placeholder="e.g., 500 kg/month, 100 cases, etc."
                    className="form-input"
                  />
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Additional Message
                  </label>
                  <div className="relative">
                    <FiMessageSquare className="absolute left-4 top-4 w-4 h-4 text-gray-400" />
                    <textarea
                      {...register('message')}
                      rows={4}
                      placeholder="Tell us about your business requirements, delivery location, or any specific needs..."
                      className="form-input pl-12 resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-primary justify-center py-4 text-base shine-effect disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Submit Inquiry
                      <FiSend className="w-5 h-5" />
                    </span>
                  )}
                </button>

                <p className="text-center text-xs text-gray-400 mt-4 font-inter">
                  By submitting, you agree to be contacted by our sales team. Your information is kept private.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
