import React, { useEffect } from 'react';
import { preloadAllImages } from './utils/imagePreloader';
import { TopBanner } from './components/TopBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PromoDiscountBanner } from './components/PromoDiscountBanner';
import { ToysCatalog } from './components/ToysCatalog';
import { PhotoGallery } from './components/PhotoGallery';
import { PartySimulator } from './components/PartySimulator';
import { Differentiators } from './components/Differentiators';
import { AboutSection } from './components/AboutSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { CompanyInfo } from './components/CompanyInfo';
import { Footer } from './components/Footer';

export default function App() {
  useEffect(() => {
    preloadAllImages();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-amber-50/30 text-slate-800 relative selection:bg-rose-500 selection:text-white">
      {/* 1. Top Announcement Bar */}
      <TopBanner />

      {/* 2. Sticky Navbar with WhatsApp & Instagram */}
      <Navbar />

      {/* Main Landing Page Flow */}
      <main className="flex-1">
        {/* 3. Hero Section */}
        <Hero />

        {/* 4. Special Booking Condition Banner */}
        <PromoDiscountBanner />

        {/* 5. Toys & Services Catalog */}
        <ToysCatalog />

        {/* 6. Photo Gallery (Imgur images from prompt) */}
        <PhotoGallery />

        {/* 7. Interactive Party Budget Simulator */}
        <PartySimulator />

        {/* 8. Key Differentiators */}
        <Differentiators />

        {/* 9. About Us (Levando alegria para sua festa) */}
        <AboutSection />

        {/* 10. Testimonials & Social Proof in Manaus */}
        <Testimonials />

        {/* 11. FAQ Accordion */}
        <FAQSection />

        {/* 12. High-Impact Closing CTA (Sua diversão garantida) */}
        <FinalCTA />

        {/* 13. Company & Location Information */}
        <CompanyInfo />
      </main>

      {/* 14. Footer */}
      <Footer />
    </div>
  );
}

