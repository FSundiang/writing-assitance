'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/hero-section';
import { ServicesSection } from '@/components/services-section';
import { PricingSection } from '@/components/pricing-section';



export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />

      {/* Main Content */}
      <main className="flex-1 w-full">
        {/* Navbar */}
        <Navbar onSidebarToggle={() => setSidebarOpen(!sidebarOpen)} />

        {/* Content with navbar offset */}
        <div className="pt-16">
          {/* Hero Section */}
          <HeroSection />

        {/* Services Section */}
        <section id="services" className="bg-gradient-to-b from-transparent via-primary/5 to-transparent">
          <ServicesSection />
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="bg-secondary">
          <PricingSection />
        </section>
        </div>
      </main>
    </div>
  );
}
