import React, { useState, useEffect } from 'react';
import { Language, TextSize, ContrastMode } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { Title22ComplianceSection } from './components/Title22ComplianceSection';
import { EligibilityChecker } from './components/EligibilityChecker';
import { IntakeProcedureSection } from './components/IntakeProcedureSection';
import { DailyScheduleSection } from './components/DailyScheduleSection';
import { LocationMapSection } from './components/LocationMapSection';
import { ContactFormSection } from './components/ContactFormSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [textSize, setTextSize] = useState<TextSize>('normal');
  const [contrastMode, setContrastMode] = useState<ContrastMode>('normal');
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Active section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'services', 'compliance', 'eligibility', 'intake', 'schedule', 'location', 'contact', 'faq'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getTextSizeClass = () => {
    switch (textSize) {
      case 'large':
        return 'text-[110%]';
      case 'xlarge':
        return 'text-[122%]';
      default:
        return 'text-[100%]';
    }
  };

  const getContrastClass = () => {
    if (contrastMode === 'high-contrast') {
      return 'contrast-125 brightness-105 saturate-125';
    }
    return '';
  };

  return (
    <div className={`min-h-screen bg-white text-slate-900 transition-all ${getTextSizeClass()} ${getContrastClass()}`}>
      {/* Top Header Navigation & Accessibility Bar */}
      <Header
        language={language}
        setLanguage={setLanguage}
        textSize={textSize}
        setTextSize={setTextSize}
        contrastMode={contrastMode}
        setContrastMode={setContrastMode}
        activeSection={activeSection}
      />

      {/* Hero Section */}
      <main>
        <Hero language={language} />

        {/* About CBAS & Title 22 Overview */}
        <AboutSection />

        {/* Essential Core Services (Nursing, PT/OT, Social, Meals, Transport) */}
        <ServicesSection />

        {/* Title 22 Regulatory Compliance Framework */}
        <Title22ComplianceSection />

        {/* Interactive Eligibility Checker */}
        <EligibilityChecker />

        {/* Step-by-step Intake & Referral Roadmap */}
        <IntakeProcedureSection />

        {/* Sample Daily Program Schedule */}
        <DailyScheduleSection />

        {/* Location & Google Maps Integration */}
        <LocationMapSection />

        {/* Direct Contact Form & Referral Submission */}
        <ContactFormSection />

        {/* Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
