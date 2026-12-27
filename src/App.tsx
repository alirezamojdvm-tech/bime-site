/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import CalculatorSection from './components/CalculatorSection';
import DirectorySection from './components/DirectorySection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import type { InsuranceCategoryId } from './data/insuranceData';

export default function App() {
  const [activeCalcCategory, setActiveCalcCategory] =
    useState<InsuranceCategoryId>('third-party');
  const [contactPrefill, setContactPrefill] = useState<{
    category?: string;
    details?: string;
  }>({});

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to #section after React has rendered (deep links and redirects)
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  const handleStartCalculator = (category?: InsuranceCategoryId) => {
    if (category) {
      setActiveCalcCategory(category);
    }
    scrollToElement('calculator');
  };

  const handleApplyToContact = (payload: { categoryLabel: string; details: string }) => {
    setContactPrefill({
      category: payload.categoryLabel,
      details: payload.details,
    });
    scrollToElement('contact');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onSelectQuote={() => scrollToElement('contact')} />
      <main>
        <HeroSection onStartCalculator={handleStartCalculator} />
        <ServicesSection
          onCalculateService={handleStartCalculator}
          onRequestService={(categoryLabel) =>
            handleApplyToContact({
              categoryLabel,
              details: `درخواست استعلام قیمت و صدور ${categoryLabel}`,
            })
          }
        />
        <CalculatorSection
          activeCategory={activeCalcCategory}
          onChangeCategory={setActiveCalcCategory}
          onApplyToContact={handleApplyToContact}
        />
        <DirectorySection onSelectTopic={handleApplyToContact} />
        <FaqSection />
        <ContactSection
          prefillCategory={contactPrefill.category}
          prefillDetails={contactPrefill.details}
        />
      </main>
      <Footer />
    </div>
  );
}
