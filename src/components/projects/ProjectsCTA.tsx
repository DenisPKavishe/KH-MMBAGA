"use client";

import { useEffect } from 'react';
import Link from 'next/link';

export default function ProjectsCTA() {
  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal-cta');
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
    <section className="split-cta w-full py-20 md:py-24 relative overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-6 md:px-10">
        <div className="reveal-cta transition-all duration-700 bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-2xl border border-white/40 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <i className="fas fa-calendar-check text-orange-500 text-3xl animate-pulse-slow"></i>
            <span className="text-orange-700 font-bold uppercase tracking-wider text-sm">Limited Project Slots Available</span>
          </div>
          <h3 className="text-3xl md:text-4xl font-black text-gray-800 mb-4">
            Book Your <span className="text-orange-500">Construction or Supply</span> Project
          </h3>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Ready to start your next industrial or commercial project? Our Arusha & Moshi experts deliver excellence on time. From brewery coatings to mega structures — let's bring your vision to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-gray-700">
              <i className="fas fa-clock text-orange-500"></i> 48h quote turnaround
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <i className="fas fa-chart-simple text-orange-500"></i> Free site inspection
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <i className="fas fa-handshake text-orange-500"></i> 1-year warranty
            </div>
          </div>
          <div className="flex justify-center">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center gap-3"
            >
              <i className="fas fa-calendar-alt"></i> Book Your Project Now
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
          <p className="text-xs text-gray-500 mt-6 text-center border-t pt-4">
            <i className="fas fa-shield-alt text-orange-400"></i> 100% satisfaction guaranteed | Licensed & certified contractors in Tanzania
          </p>
        </div>
      </div>

      <style jsx>{`
        .split-cta {
          position: relative;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
        }
        .split-cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('https://plus.unsplash.com/premium_photo-1681691757922-6d8b206abedc?q=80&w=1170&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          z-index: 0;
          opacity: 0.4;
        }
        .split-cta::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.6);
          z-index: 1;
        }
        @media (max-width: 1024px) {
          .split-cta::before {
            width: 100%;
            opacity: 0.3;
          }
        }
        .split-cta > :not(style) {
          position: relative;
          z-index: 2;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        .reveal-cta {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-cta.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}