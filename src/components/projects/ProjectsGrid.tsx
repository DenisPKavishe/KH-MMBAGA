"use client";

import { useEffect } from 'react';
import Link from 'next/link';

const projects = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    title: 'Kilimanjaro Brewery Expansion',
    description: 'Structural reinforcement, industrial painting, and anti-corrosion coating for fermentation halls. +40% capacity increase.',
    date: 'Mar 2024',
    status: 'Completed',
    statusColor: 'bg-orange-500',
    statusIcon: 'fa-trophy',
    tags: ['Structural', 'Epoxy Coating'],
    tagIcons: ['fa-hard-hat', 'fa-paint-roller'],
    delay: 100,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1651245599271-307037f48805?q=80&w=736&auto=format&fit=crop',
    title: 'Moshi Logistics Hub Coatings',
    description: 'High-durability epoxy flooring & fireproofing for 15,000 sqm warehouse. Enhanced safety and chemical resistance.',
    date: 'Jan 2024',
    status: 'Delivered',
    statusColor: 'bg-green-500',
    statusIcon: 'fa-check-circle',
    tags: ['Fireproofing', 'Epoxy Floors'],
    tagIcons: ['fa-fire-extinguisher', 'fa-layer-group'],
    delay: 200,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1712823600760-1ee072f9ef54?q=80&w=1074&auto=format&fit=crop',
    title: 'Serengeti Breweries Coating',
    description: 'Anti-corrosive industrial painting for processing units & storage tanks. Extended equipment lifecycle by 8+ years.',
    date: 'Sep 2023',
    status: 'Awarded',
    statusColor: 'bg-purple-500',
    statusIcon: 'fa-award',
    tags: ['Anti-Corrosive', 'Processing'],
    tagIcons: ['fa-tint', 'fa-industry'],
    delay: 300,
  },
  {
    id: 4,
    image: 'https://plus.unsplash.com/premium_photo-1681691912442-68c4179c530c?q=80&w=1171&auto=format&fit=crop',
    title: 'Arusha Central Business Hub',
    description: 'Full construction & premium finishing, modern facade, supply chain management. 25,000 sqm development.',
    date: 'Jun 2024',
    status: 'Landmark',
    statusColor: 'bg-blue-500',
    statusIcon: 'fa-star',
    tags: ['Commercial', 'Premium Finish'],
    tagIcons: ['fa-building', 'fa-brush'],
    delay: 400,
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1639979596829-fbb17c6d33a9?q=80&w=688&auto=format&fit=crop',
    title: 'Tanzania Distilleries Upgrade',
    description: 'High-temperature resistant coatings & structural refurbishment for distillation columns. Improved thermal efficiency.',
    date: 'Feb 2024',
    status: 'Industrial',
    statusColor: 'bg-amber-600',
    statusIcon: 'fa-flask',
    tags: ['Heat Resistant', 'Safety'],
    tagIcons: ['fa-thermometer-high', 'fa-shield-alt'],
    delay: 500,
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
    title: 'Moshi Green Valley Estate',
    description: 'Eco-friendly construction & premium supply for 50+ luxury villas. Complete material supply chain.',
    date: 'Apr 2024',
    status: 'Residential',
    statusColor: 'bg-teal-500',
    statusIcon: 'fa-home',
    tags: ['Eco-Friendly', 'Supply Chain'],
    tagIcons: ['fa-leaf', 'fa-truck'],
    delay: 600,
  },
];

export default function ProjectsGrid() {
  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal-project');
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
    <section className="projects-split-bg w-full py-24 md:py-32 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="reveal-project transition-all duration-700">
            <span className="text-orange-500 font-bold tracking-widest uppercase text-xs border-b-2 border-orange-500 inline-block pb-1">
              <i className="fas fa-drafting-compass mr-1"></i> Our Featured Works
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-4 mb-5">
              Engineering <span className="text-orange-500">Excellence</span> Through Projects
            </h2>
            <div className="w-28 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 text-lg">
              Each project reflects our commitment to quality, innovation, and client satisfaction across Arusha, Moshi, and Tanzania.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg card-hover transition-all duration-500 reveal-project transition-all duration-700 delay-${project.delay}`}
            >
              <div className="project-img-wrapper relative h-56">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-img w-full h-full object-cover"
                />
                <div className={`absolute top-4 right-4 ${project.statusColor} text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg`}>
                  <i className={`fas ${project.statusIcon} mr-1`}></i> {project.status}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <i className="far fa-calendar-alt text-orange-400"></i> {project.date}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                      <i className={`fas ${project.tagIcons[idx]} mr-1`}></i> {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <div className="reveal-project transition-all duration-700 delay-700">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-3 bg-gray-900 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              <i className="fas fa-folder-open text-orange-400 group-hover:text-white"></i> View Complete Project Gallery
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .projects-split-bg {
          position: relative;
          background: white;
        }
        .projects-split-bg::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80');
          background-size: cover;
          background-position: center;
          z-index: 0;
          opacity: 0.12;
        }
        @media (max-width: 1024px) {
          .projects-split-bg::before {
            width: 100%;
            opacity: 0.08;
          }
        }
        .projects-split-bg > :not(style) {
          position: relative;
          z-index: 2;
        }
        
        .card-hover {
          transition: all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1.1);
        }
        .card-hover:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 25px 35px -12px rgba(0, 0, 0, 0.3);
        }
        
        .project-img-wrapper {
          overflow: hidden;
        }
        .project-img {
          transition: transform 0.6s ease;
        }
        .group:hover .project-img {
          transform: scale(1.1);
        }
        
        .reveal-project {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-project.visible {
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
      `}</style>
    </section>
  );
}