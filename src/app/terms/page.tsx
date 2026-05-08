"use client";

import { useEffect } from 'react';
import Link from 'next/link';

export default function TermsPage() {
  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal-section');
      reveals.forEach((reveal) => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add('visible');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[40vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop"
            alt="Legal Terms"
            className="w-full h-full object-cover object-center brightness-40"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <div className="reveal-section transition-all duration-700">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Terms of Use</h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
              Please read these terms carefully before using our website and services
            </p>
            <p className="text-sm text-gray-300 mt-4">Last Updated: January 1, 2025</p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
            
            {/* Introduction */}
            <div className="reveal-section transition-all duration-700 delay-100 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">1. Introduction</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                Welcome to KH MMBAGA Construction and Supplier. These Terms of Use govern your access to and use of our website, services, and any related applications (collectively, the "Services"). By accessing or using our Services, you agree to be bound by these Terms.
              </p>
              <p className="text-gray-600 leading-relaxed">
                KH MMBAGA Construction and Supplier ("we," "our," or "us") is a construction and supply company based in Arusha, Tanzania. We provide construction services, industrial painting, material supply, and hardware sales throughout Tanzania.
              </p>
            </div>

            {/* Acceptance of Terms */}
            <div className="reveal-section transition-all duration-700 delay-200 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">2. Acceptance of Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                By accessing our website, placing an order, or using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree with any part of these Terms, you must not use our Services.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Your continued use of our Services after any changes constitutes your acceptance of the modified Terms.
              </p>
            </div>

            {/* Services Offered */}
            <div className="reveal-section transition-all duration-700 delay-300 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">3. Services Offered</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                KH MMBAGA offers the following services:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Construction and industrial building services</li>
                <li>Industrial painting and coating applications</li>
                <li>Construction material supply (cement, steel, aggregates, etc.)</li>
                <li>Hardware tools and equipment sales</li>
                <li>Brewery facility solutions and specialized coatings</li>
                <li>Project management and consulting services</li>
                <li>Renovation and remodeling services</li>
              </ul>
            </div>

            {/* Orders and Payments */}
            <div className="reveal-section transition-all duration-700 delay-400 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">4. Orders and Payments</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                When you place an order through our website or directly with our team, you agree to provide accurate and complete information. All orders are subject to acceptance by KH MMBAGA.
              </p>
              <p className="text-gray-600 leading-relaxed mb-3">
                Payment terms:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Prices are quoted in Tanzanian Shillings (TZS) unless otherwise specified</li>
                <li>Payment methods accepted: Bank transfer, Mobile money, Cash on delivery (terms apply)</li>
                <li>A 50% deposit may be required for large construction projects</li>
                <li>Final payment is due upon completion or delivery as stated in your contract</li>
                <li>Late payments may incur interest charges at 2% per month</li>
              </ul>
            </div>

            {/* Shipping and Delivery */}
            <div className="reveal-section transition-all duration-700 delay-500 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">5. Shipping and Delivery</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We offer delivery services throughout Arusha, Moshi, and across Tanzania. Delivery timelines are estimates and not guaranteed unless specified in a written contract.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Standard delivery within Arusha: 1-2 business days</li>
                <li>Standard delivery within Moshi: 1-2 business days</li>
                <li>Delivery to other regions: 3-7 business days depending on location</li>
                <li>Shipping costs are calculated based on order value, weight, and destination</li>
                <li>Risk of loss passes to you upon delivery</li>
              </ul>
            </div>

            {/* Returns and Refunds */}
            <div className="reveal-section transition-all duration-700 delay-600 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">6. Returns and Refunds</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We strive for your satisfaction with our products and services. Our return policy:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Unused tools and equipment may be returned within 7 days of purchase</li>
                <li>Returns require original packaging and proof of purchase</li>
                <li>Custom orders and special orders are non-returnable</li>
                <li>Construction services are non-refundable once work has commenced</li>
                <li>Refunds will be processed within 14 business days of approved return</li>
                <li>A 15% restocking fee may apply to returned items</li>
              </ul>
            </div>

            {/* Warranties and Disclaimers */}
            <div className="reveal-section transition-all duration-700 delay-700 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">7. Warranties and Disclaimers</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                KH MMBAGA warrants that our construction services will be performed in a professional manner and that products will be free from defects for 30 days from delivery.
              </p>
              <p className="text-gray-600 leading-relaxed mb-3">
                TO THE FULLEST EXTENT PERMITTED BY LAW, KH MMBAGA DISCLAIMS ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Implied warranties of merchantability and fitness for a particular purpose</li>
                <li>Warranties that our website will be uninterrupted or error-free</li>
                <li>Warranties regarding the accuracy or reliability of any information on our site</li>
              </ul>
            </div>

            {/* Limitation of Liability */}
            <div className="reveal-section transition-all duration-700 delay-800 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">8. Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                To the maximum extent permitted by law, KH MMBAGA shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business interruption, arising from your use of our Services.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our total liability for any claim arising from these Terms or your use of our Services shall not exceed the amount you paid us in the 12 months preceding the claim.
              </p>
            </div>

            {/* Intellectual Property */}
            <div className="reveal-section transition-all duration-700 delay-900 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">9. Intellectual Property</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                All content on our website, including text, graphics, logos, images, and software, is the property of KH MMBAGA or its content suppliers and is protected by Tanzanian and international copyright laws.
              </p>
              <p className="text-gray-600 leading-relaxed">
                You may not reproduce, distribute, modify, or create derivative works of our content without our express written permission.
              </p>
            </div>

            {/* User Obligations */}
            <div className="reveal-section transition-all duration-700 delay-1000 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">10. User Obligations</h2>
              <p className="text-gray-600 leading-relaxed mb-3">You agree to:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Provide accurate and complete information when using our Services</li>
                <li>Use our Services only for lawful purposes</li>
                <li>Not interfere with or disrupt our website or servers</li>
                <li>Not attempt to gain unauthorized access to any portion of our Services</li>
                <li>Not upload malicious code or content that violates any laws</li>
                <li>Not use our Services to harass, abuse, or harm others</li>
              </ul>
            </div>

            {/* Governing Law */}
            <div className="reveal-section transition-all duration-700 delay-1100 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">11. Governing Law</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                These Terms shall be governed by and construed in accordance with the laws of the United Republic of Tanzania, without regard to its conflict of law principles.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Any dispute arising from these Terms or your use of our Services shall be resolved exclusively in the courts of Arusha, Tanzania.
              </p>
            </div>

            {/* Termination */}
            <div className="reveal-section transition-all duration-700 delay-1200 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">12. Termination</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We reserve the right to terminate or suspend your access to our Services immediately, without prior notice, for conduct that we believe violates these Terms or is harmful to other users or our business interests.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Upon termination, your right to use our Services will immediately cease, and any outstanding payments become immediately due.
              </p>
            </div>

            {/* Contact Information */}
            <div className="reveal-section transition-all duration-700 delay-1300 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">13. Contact Information</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                If you have any questions about these Terms, please contact us:
              </p>
              <div className="bg-gray-50 rounded-xl p-6 mt-4">
                <p className="text-gray-700 mb-2">
                  <i className="fas fa-building text-primary w-6"></i> <strong>KH MMBAGA Construction and Supplier</strong>
                </p>
                <p className="text-gray-700 mb-2">
                  <i className="fas fa-map-marker-alt text-primary w-6"></i> Plot 45, Nyerere Road, Arusha, Tanzania
                </p>
                <p className="text-gray-700 mb-2">
                  <i className="fas fa-phone text-primary w-6"></i> +255 756 000 123
                </p>
                <p className="text-gray-700 mb-2">
                  <i className="fas fa-envelope text-primary w-6"></i> legal@khmmbaga.co.tz
                </p>
                <p className="text-gray-700">
                  <i className="fas fa-globe text-primary w-6"></i> www.khmmbaga.co.tz
                </p>
              </div>
            </div>

            {/* Acknowledgment */}
            <div className="reveal-section transition-all duration-700 delay-1400 mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-500 text-sm text-center">
                By using KH MMBAGA's website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Use.
              </p>
              <p className="text-gray-400 text-xs text-center mt-4">
                © 2025 KH MMBAGA Construction and Supplier. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-8 bg-primary/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-600 text-sm">
            <i className="fas fa-gavel text-primary mr-2"></i>
            These Terms of Use were last updated on January 1, 2025.
          </p>
        </div>
      </section>

      <style jsx>{`
        .reveal-section {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-section.visible {
          opacity: 1;
          transform: translateY(0);
        }
        
        .delay-100 { transition-delay: 0.1s; }
        .delay-200 { transition-delay: 0.2s; }
        .delay-300 { transition-delay: 0.3s; }
        .delay-400 { transition-delay: 0.4s; }
        .delay-500 { transition-delay: 0.5s; }
        .delay-600 { transition-delay: 0.6s; }
        .delay-700 { transition-delay: 0.7s; }
        .delay-800 { transition-delay: 0.8s; }
        .delay-900 { transition-delay: 0.9s; }
        .delay-1000 { transition-delay: 1.0s; }
        .delay-1100 { transition-delay: 1.1s; }
        .delay-1200 { transition-delay: 1.2s; }
        .delay-1300 { transition-delay: 1.3s; }
        .delay-1400 { transition-delay: 1.4s; }
      `}</style>
    </>
  );
}