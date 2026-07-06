import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import MedicalCommitment from '@/components/MedicalCommitment';
import YouthCare from '@/components/YouthCare';
import Technology from '@/components/Technology';
import ServicesGrid from '@/components/ServicesGrid';
import Doctors from '@/components/Doctors';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <Hero />
      <About />
      <MedicalCommitment />
      <YouthCare />
      <Technology />
      <ServicesGrid />
      <Doctors />
      <Contact />
      <Footer />
    </div>
  );
}
