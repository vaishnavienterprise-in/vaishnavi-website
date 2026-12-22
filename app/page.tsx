'use client';

import Hero from '@/components/Hero';
import About from '@/components/About';
import Features from '@/components/Features';
import Solutions from '@/components/Solutions';
import Industries from '@/components/Industries';
import Clients from '@/components/Clients';
import Calculator from '@/components/Calculator';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Solutions />
      <Industries />
      <Clients />
      <Calculator />
      <Contact />
      <Footer />
    </main>
  );
}
