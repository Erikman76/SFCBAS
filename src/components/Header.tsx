import React, { useState } from 'react';
import { Phone, Printer, MapPin, Clock, Eye, Type, Menu, X, Check, ShieldCheck } from 'lucide-react';
import { CENTER_INFO, TRANSLATIONS } from '../data/cbasData';
import { Language, TextSize, ContrastMode } from '../types';
import { Logo } from './Logo';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  contrastMode: ContrastMode;
  setContrastMode: (mode: ContrastMode) => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  setLanguage,
  textSize,
  setTextSize,
  contrastMode,
  setContrastMode,
  activeSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const navLinks = [
    { id: 'hero', label: t.navHome },
    { id: 'about', label: t.navAbout },
    { id: 'services', label: t.navServices },
    { id: 'compliance', label: t.navCompliance },
    { id: 'eligibility', label: t.navEligibility },
    { id: 'intake', label: t.navIntake },
    { id: 'schedule', label: t.navSchedule },
    { id: 'location', label: t.navLocation },
    { id: 'contact', label: t.navContact },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm print:hidden">
      {/* ACCESSIBILITY & CONTACT TOP BAR */}
      <div className="bg-slate-900 text-slate-100 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Contact Details */}
          <div className="flex flex-wrap items-center gap-4 text-slate-200">
            <a
              href={`tel:${CENTER_INFO.phone.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-1.5 font-bold text-amber-400 hover:text-amber-300 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 rounded px-1"
              aria-label={`Call Phone Number ${CENTER_INFO.phone}`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Phone: {CENTER_INFO.phone}</span>
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <div className="flex items-center gap-1.5 text-slate-300">
              <Printer className="w-3.5 h-3.5 text-sky-400" />
              <span>Fax: {CENTER_INFO.fax}</span>
            </div>
            <span className="text-slate-600 hidden md:inline">|</span>
            <div className="hidden md:flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{CENTER_INFO.address}, S.F., CA 94115</span>
            </div>
          </div>

          {/* Accessibility Controls & Language Selector */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Text Size Switcher */}
            <div className="flex items-center gap-1 bg-slate-800 rounded-md p-0.5 border border-slate-700">
              <span className="text-[10px] uppercase font-semibold text-slate-400 px-1 hidden sm:inline flex items-center gap-0.5">
                <Type className="w-3 h-3" /> {t.textSize}:
              </span>
              <button
                onClick={() => setTextSize('normal')}
                className={`px-1.5 py-0.5 text-xs rounded transition-colors ${
                  textSize === 'normal'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="Standard Text Size"
                aria-label="Standard Text Size"
              >
                A
              </button>
              <button
                onClick={() => setTextSize('large')}
                className={`px-1.5 py-0.5 text-xs rounded font-semibold transition-colors ${
                  textSize === 'large'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="Large Text Size (+15%)"
                aria-label="Large Text Size"
              >
                A+
              </button>
              <button
                onClick={() => setTextSize('xlarge')}
                className={`px-1.5 py-0.5 text-xs rounded font-bold transition-colors ${
                  textSize === 'xlarge'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="Extra Large Text Size (+30%)"
                aria-label="Extra Large Text Size"
              >
                A++
              </button>
            </div>

            {/* Contrast Mode Toggle */}
            <button
              onClick={() =>
                setContrastMode(contrastMode === 'normal' ? 'high-contrast' : 'normal')
              }
              className={`flex items-center gap-1 px-2 py-1 text-xs rounded border transition-colors ${
                contrastMode === 'high-contrast'
                  ? 'bg-amber-400 text-slate-950 font-bold border-amber-300'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
              }`}
              title="Toggle High Contrast Mode"
              aria-label="Toggle High Contrast Mode"
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.contrast}</span>
            </button>

            {/* Language Picker */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-slate-800 text-slate-100 border border-slate-700 rounded text-xs px-2 py-1 font-medium focus:outline-none focus:ring-1 focus:ring-amber-400 cursor-pointer"
              aria-label="Select Language"
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="zh">繁體中文</option>
              <option value="tl">Tagalog</option>
            </select>

            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="hidden lg:flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded text-xs border border-slate-700 transition-colors"
              title="Print Page / Save PDF"
              aria-label="Print Page"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION BAR */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-3 text-left group focus:outline-none focus:ring-2 focus:ring-blue-600 rounded p-1"
        >
          <div className="flex items-center justify-center shrink-0">
            <Logo size="sm" showSubtitle={false} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none group-hover:text-blue-900 transition-colors">
                San Francisco CBAS
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold bg-blue-100 text-blue-900 border border-blue-200 rounded-full">
                <ShieldCheck className="w-3 h-3 text-blue-700" />
                Licensed ADHC
              </span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-400 mt-0.5">
              {CENTER_INFO.subtitle}
            </p>
          </div>
        </button>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  isActive
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* CTA Button & Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollTo('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-amber-500"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{t.inquireNow}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 text-white border-t border-slate-800 px-4 py-4 space-y-2 shadow-xl animate-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-2 mb-3 pb-3 border-b border-slate-800 text-xs">
            <a
              href={`tel:${CENTER_INFO.phone.replace(/[^0-9]/g, '')}`}
              className="flex items-center justify-center gap-1.5 bg-amber-500 text-slate-950 font-bold py-2 px-3 rounded-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us</span>
            </a>
            <button
              onClick={() => scrollTo('eligibility')}
              className="flex items-center justify-center gap-1.5 bg-blue-600 text-white font-bold py-2 px-3 rounded-lg"
            >
              <span>{t.checkEligibility}</span>
            </button>
          </div>

          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="w-full text-left px-3 py-2.5 text-sm font-semibold rounded-lg hover:bg-slate-800 text-slate-200 transition-colors flex items-center justify-between"
            >
              <span>{link.label}</span>
              {activeSection === link.id && <Check className="w-4 h-4 text-amber-400" />}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
