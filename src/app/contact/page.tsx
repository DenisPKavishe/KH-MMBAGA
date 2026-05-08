"use client";

import ContactHero from '@/components/contact/ContactHero';
import DirectorSection from '@/components/contact/DirectorSection';
import ContactMethods from '@/components/contact/ContactMethods';
import TeamCards from '@/components/contact/MembersList';

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <DirectorSection />
      <TeamCards />
      <ContactMethods />
    </>
  );
}