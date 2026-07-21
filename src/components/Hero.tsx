import React from 'react';
import { Phone, Printer, MapPin, ShieldCheck, Heart, Users, FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import { CENTER_INFO, TRANSLATIONS } from '../data/cbasData';
import { Language } from '../types';
import { Logo } from './Logo';

interface HeroProps {
  language: Language;
}

export const Hero: React.FC<HeroProps> = ({ language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden py-12 lg:py-16">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Top Announcement Tag */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-slate-800/80 backdrop-blur-md border border-slate-700/80 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-amber-300 shadow-lg">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>California Licensed Community-Based Adult Services Facility</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Hero Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                San Francisco <span className="text-amber-400">CBAS</span>
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-sky-200">
                Adult Day Health Center
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Providing compassionate, person-centered medical care, nursing, rehabilitation therapy, social support, and door-to-door transportation to help San Francisco seniors and adults with disabilities live safely and independently at home.
            </p>

            {/* Address & Quick Info Box */}
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4 backdrop-blur-sm grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">{CENTER_INFO.address}</p>
                  <p className="text-xs text-slate-300">{CENTER_INFO.cityStateZip}</p>
                  <p className="text-[11px] text-sky-300 mt-0.5">{CENTER_INFO.neighborhood}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 border-t sm:border-t-0 sm:border-l border-slate-700/80 pt-2 sm:pt-0 sm:pl-3">
                <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <a
                    href={`tel:${CENTER_INFO.phone.replace(/[^0-9]/g, '')}`}
                    className="font-bold text-amber-300 hover:underline text-base"
                  >
                    {CENTER_INFO.phone}
                  </a>
                  <p className="text-xs text-slate-300">Fax: {CENTER_INFO.fax}</p>
                  <p className="text-[11px] text-slate-400">{CENTER_INFO.operatingHours}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={() => scrollTo('contact')}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg hover:shadow-amber-500/20 transition-all flex items-center gap-2 focus:ring-4 focus:ring-amber-400"
              >
                <FileText className="w-5 h-5" />
                <span>{t.inquireNow}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo('eligibility')}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg border border-blue-400/30 transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5 text-sky-300" />
                <span>{t.checkEligibility}</span>
              </button>

              <a
                href={`tel:${CENTER_INFO.phone.replace(/[^0-9]/g, '')}`}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm px-5 py-3.5 rounded-xl border border-slate-700 transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{CENTER_INFO.phone}</span>
              </a>
            </div>

            {/* Highlights Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-slate-800 text-xs">
              <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-semibold text-slate-200">100% Medi-Cal Covered</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                <Heart className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="font-semibold text-slate-200">Door-to-Door Van</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                <Users className="w-4 h-4 text-sky-400 shrink-0" />
                <span className="font-semibold text-slate-200">MDAT Clinical Team</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-semibold text-slate-200">CDPH Licensed</span>
              </div>
            </div>
          </div>

          {/* Hero Branding Card & Logo Exhibit */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-white text-slate-900 rounded-2xl shadow-2xl p-6 border-4 border-amber-400/80 relative overflow-hidden text-center">
              <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white text-xs font-bold py-1.5 px-3 rounded-full inline-flex items-center gap-1.5 mb-4 shadow">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Licensed Adult Day Health Center</span>
              </div>

              {/* Logo Component */}
              <div className="my-2 flex justify-center p-2 bg-slate-50 rounded-xl border border-slate-100">
                <Logo size="lg" showSubtitle={true} />
              </div>

              <div className="mt-4 pt-4 border-t border-slate-200 space-y-2 text-left text-xs text-slate-700">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-500">State License:</span>
                  <span className="font-bold text-slate-900">{CENTER_INFO.licenseNumber}</span>
                </div>
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-500">Regulation:</span>
                  <span className="font-bold text-blue-900">California CCR Division 5</span>
                </div>
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-500">Location:</span>
                  <span className="font-bold text-slate-900">1550 Steiner St, S.F., CA</span>
                </div>
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-500">Cost to Qualified Beneficiaries:</span>
                  <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">$0 (Medi-Cal Covered)</span>
                </div>
              </div>

              {/* Quick Referral Note */}
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 text-left flex items-start gap-2">
                <Printer className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Physicians & Case Managers:</span> Fax referrals and H&P directly to{' '}
                  <span className="font-black text-amber-950">{CENTER_INFO.fax}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
