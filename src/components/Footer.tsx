import React from 'react';
import { CENTER_INFO } from '../data/cbasData';
import { Logo } from './Logo';
import { Phone, Printer, MapPin, Mail, ShieldCheck, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 text-xs print:text-black print:bg-white print:border-none">
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
        {/* Top 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand & Address Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-xl">
                <Logo size="sm" showSubtitle={false} />
              </div>
              <div>
                <h3 className="text-lg font-black text-white">{CENTER_INFO.name}</h3>
                <p className="text-xs font-bold text-amber-400">{CENTER_INFO.subtitle}</p>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              {CENTER_INFO.tagline}
            </p>

            <div className="space-y-1.5 text-slate-300 font-medium">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>{CENTER_INFO.address}</strong>, {CENTER_INFO.cityStateZip}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Phone: <a href={`tel:${CENTER_INFO.phone.replace(/[^0-9]/g, '')}`} className="text-amber-300 font-bold hover:underline">{CENTER_INFO.phone}</a></span>
              </p>
              <p className="flex items-center gap-2">
                <Printer className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Fax: <strong className="text-white">{CENTER_INFO.fax}</strong></span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Email: <a href={`mailto:${CENTER_INFO.email}`} className="text-amber-300 font-bold hover:underline">{CENTER_INFO.email}</a></span>
              </p>
            </div>
          </div>

          {/* Title 22 Licensing & Standards */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>State Licensing & Regulations</span>
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span><strong>California Department of Public Health (CDPH)</strong> License #{CENTER_INFO.licenseNumber}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span><strong>California Department of Aging (CDA)</strong> Certified Community-Based Adult Services Provider</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>California Code of Regulations (CCR) <strong>Division 5</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>100% Covered by <strong>San Francisco Health Plan (SFHP)</strong> & <strong>Anthem Blue Cross Medi-Cal</strong></span>
              </li>
            </ul>
          </div>

          {/* Quick Links & Back to top */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-1 gap-2 text-slate-400">
              <a href="#about" className="hover:text-amber-300 transition-colors">About CBAS Program</a>
              <a href="#services" className="hover:text-amber-300 transition-colors">Core Nursing & Rehab Services</a>
              <a href="#compliance" className="hover:text-amber-300 transition-colors">State Compliance Matrix</a>
              <a href="#eligibility" className="hover:text-amber-300 transition-colors">Eligibility Questionnaire</a>
              <a href="#intake" className="hover:text-amber-300 transition-colors">Intake & Admission Steps</a>
              <a href="#location" className="hover:text-amber-300 transition-colors">Location & MUNI Directions</a>
              <a href="#contact" className="hover:text-amber-300 transition-colors">Submit Physician Referral</a>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-4 inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 px-3 py-2 rounded-lg border border-slate-700 transition-colors text-xs font-bold"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Non-Discrimination Notice */}
        <div className="pt-6 border-t border-slate-800/80 text-[11px] text-slate-500 leading-relaxed space-y-2">
          <p>
            <strong>Medi-Cal Non-Discrimination Notice:</strong> San Francisco CBAS complies with applicable Federal civil rights laws and California non-discrimination regulations. We do not discriminate, exclude, or treat individuals differently on the basis of race, color, national origin, age, disability, sex, sexual orientation, gender identity, or religion.
          </p>
          <p className="flex flex-wrap items-center justify-between gap-2 text-slate-400">
            <span>© {new Date().getFullYear()} San Francisco CBAS Adult Day Health Center. All rights reserved.</span>
            <span>1550 Steiner St, San Francisco, CA 94115 • Tel: 415-963-4802 • Email: {CENTER_INFO.email}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
