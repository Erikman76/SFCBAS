import React, { useState } from 'react';
import { CORE_SERVICES } from '../data/cbasData';
import { ServiceDetail } from '../types';
import { Stethoscope, Activity, HeartHandshake, UserCheck, Utensils, Smile, Bus, CheckCircle2, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>('nursing-care');

  const categories = [
    { id: 'all', label: 'All Core Services' },
    { id: 'medical', label: 'Medical & Rehab' },
    { id: 'social', label: 'Social & Mental Health' },
    { id: 'support', label: 'Personal Care & Transit' },
    { id: 'nutrition', label: 'Dietary & Nutrition' },
  ];

  const filteredServices = CORE_SERVICES.filter((service) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'medical') return service.category === 'medical' || service.category === 'rehabilitation';
    if (selectedCategory === 'social') return service.category === 'social';
    if (selectedCategory === 'support') return service.category === 'support';
    if (selectedCategory === 'nutrition') return service.category === 'nutrition';
    return true;
  });

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-6 h-6 text-blue-900" />;
      case 'Activity': return <Activity className="w-6 h-6 text-amber-700" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-rose-800" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-indigo-800" />;
      case 'Utensils': return <Utensils className="w-6 h-6 text-emerald-800" />;
      case 'Smile': return <Smile className="w-6 h-6 text-orange-800" />;
      case 'Bus': return <Bus className="w-6 h-6 text-sky-800" />;
      default: return <ShieldCheck className="w-6 h-6 text-blue-900" />;
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedServiceId(expandedServiceId === id ? null : id);
  };

  return (
    <section id="services" className="py-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            Licensed Core Services
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Essential Health, Therapy & Support Services
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Every service at San Francisco CBAS is delivered by licensed medical specialists according to California state healthcare standards.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-900 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid / Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredServices.map((service) => {
            const isExpanded = expandedServiceId === service.id;
            return (
              <div
                key={service.id}
                className={`rounded-2xl transition-all border ${
                  isExpanded
                    ? 'bg-blue-50/50 dark:bg-slate-900 border-blue-300 dark:border-blue-800 shadow-md ring-1 ring-blue-200 dark:ring-blue-900'
                    : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                {/* Header Toggle */}
                <button
                  onClick={() => toggleExpand(service.id)}
                  className="w-full text-left p-5 flex items-start justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-blue-600 rounded-2xl"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 shrink-0">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-amber-800 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/80 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-900">
                        {service.regRef}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1.5 leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shrink-0">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {/* Expanded Details Body */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-200/80 dark:border-slate-800 space-y-4 animate-in fade-in-50">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                        Included Clinical Interventions:
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                      <div className="bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                        <span className="font-bold text-slate-500 dark:text-slate-400 block mb-0.5">Professional Staffing:</span>
                        <span className="font-semibold text-slate-900 dark:text-white">{service.staffing}</span>
                      </div>
                      <div className="bg-emerald-50 dark:bg-emerald-950/40 p-3 rounded-xl border border-emerald-200 dark:border-emerald-900">
                        <span className="font-bold text-emerald-800 dark:text-emerald-300 block mb-0.5">Senior Benefit:</span>
                        <span className="text-emerald-900 dark:text-emerald-200">{service.benefitForSeniors}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
