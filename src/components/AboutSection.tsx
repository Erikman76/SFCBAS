import React from 'react';
import { ShieldCheck, Heart, Users, Activity, CheckCircle2, Clock, MapPin, Building2, Phone } from 'lucide-react';
import { CENTER_INFO } from '../data/cbasData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            About San Francisco CBAS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Comprehensive Community-Based Adult Day Health Care
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            San Francisco CBAS is an outpatient adult day health center licensed by the California Department of Public Health (CDPH) and certified by the California Department of Aging (CDA).
          </p>
        </div>

        {/* 2-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Purpose & Mission */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-blue-800 dark:text-blue-400" />
                <span>What is Community-Based Adult Services (CBAS)?</span>
              </h3>
              <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
                Community-Based Adult Services (CBAS) is a Medi-Cal managed care benefit established under California Code of Regulations (CCR). It provides structured daytime medical, therapeutic, and social services to older adults and individuals with chronic medical conditions or disabilities.
              </p>
              <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-base leading-relaxed">
                Our center at <strong className="text-slate-900 dark:text-white">1550 Steiner St</strong> offers a safe, warm environment where participants receive skilled nursing care, physical therapy, social worker support, and hot meals during the day, returning home to their loved ones every evening.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                <div className="flex items-center gap-2 bg-blue-50 dark:bg-slate-700/60 p-3 rounded-lg border border-blue-100 dark:border-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Prevents Nursing Home Placement</span>
                </div>
                <div className="flex items-center gap-2 bg-blue-50 dark:bg-slate-700/60 p-3 rounded-lg border border-blue-100 dark:border-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>100% Medi-Cal Managed Care Covered</span>
                </div>
                <div className="flex items-center gap-2 bg-blue-50 dark:bg-slate-700/60 p-3 rounded-lg border border-blue-100 dark:border-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Licensed MDAT Medical Team</span>
                </div>
                <div className="flex items-center gap-2 bg-blue-50 dark:bg-slate-700/60 p-3 rounded-lg border border-blue-100 dark:border-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Door-to-Door Van Transportation</span>
                </div>
              </div>
            </div>

            {/* Core Mission Quote Box */}
            <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 flex items-start gap-4">
              <Heart className="w-8 h-8 text-amber-400 shrink-0 mt-1" />
              <div className="space-y-1">
                <h4 className="font-bold text-base text-amber-300">Our Core Mission</h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  "To restore health, foster dignity, combat loneliness, and empower San Francisco seniors to age peacefully in their home community with the highest standard of multidisciplinary clinical care."
                </p>
              </div>
            </div>
          </div>

          {/* Right: Key Benefit Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-start gap-3.5">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl text-blue-900 dark:text-blue-300 shrink-0">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Medical & Clinical Supervision</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  On-site Registered Nurses monitor vitals, administer medications, manage chronic conditions like diabetes or heart disease, and prevent hospital readmissions.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-start gap-3.5">
              <div className="p-3 bg-amber-100 dark:bg-amber-900/50 rounded-xl text-amber-900 dark:text-amber-300 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Essential Caregiver Respite</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  Gives family members peace of mind knowing their loved one is safely cared for, nourished, and socially engaged while caregivers attend work or take necessary personal rest.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-start gap-3.5">
              <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl text-emerald-900 dark:text-emerald-300 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">San Francisco Community Focus</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  Located at 1550 Steiner St, serving Western Addition, Pacific Heights, Richmond, Sunset, Chinatown, Mission, and all San Francisco neighborhoods with bilingual staff.
                </p>
              </div>
            </div>

            {/* Quick Contact Box */}
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-4 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between">
              <div>
                <p className="font-bold">Questions about San Francisco CBAS?</p>
                <p className="text-[11px] text-amber-800 dark:text-amber-300">Mon–Fri 8:00 AM – 4:30 PM</p>
              </div>
              <a
                href={`tel:${CENTER_INFO.phone.replace(/[^0-9]/g, '')}`}
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-3 py-2 rounded-lg transition-colors shrink-0 flex items-center gap-1 text-xs"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {CENTER_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
