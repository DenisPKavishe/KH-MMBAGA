"use client";

import HeroCarousel from '@/components/home/HeroCarousel';
import StatsBar from '@/components/home/StatsBar';
import AboutSection from '@/components/home/AboutSection';
import ServicesBanner from '@/components/home/ServicesBanner';
import ServicesGrid from '@/components/home/ServicesGrid';
import ProjectsSection from '@/components/home/ProjectsSection';
import GallerySection from '@/components/home/GallerySection';
import HardwareStore from '@/components/home/HardwareStore';
import Testimonials from '@/components/home/Testimonials';
import ContactSection from '@/components/home/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <StatsBar />
      <AboutSection />
      <ServicesBanner />
      <ServicesGrid />
      <ProjectsSection />
      <GallerySection />
      <HardwareStore />
      <Testimonials />
      <ContactSection />
    </>
  );
}