import React, { useState } from 'react';
import { STATE_STANDARD_SECTIONS } from '../data/cbasData';
import { ShieldCheck, FileCheck, Users, Clock, AlertCircle, CheckCircle2, ChevronRight, Award, Lock, BookOpen } from 'lucide-react';

export const Title22ComplianceSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('mdat-team');

  const selectedSection = STATE_STANDARD_SECTIONS.find((s) => s.id === activeTab) || STATE_STANDARD_SECTIONS[0];

  return (
    <section id="compliance" className="py-16 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            California Code of Regulations Compliance
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Regulatory Standards & State Compliance Framework
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            San Francisco CBAS operates under California Code of Regulations Division 5 guidelines, ensuring rigorous medical standards, licensing compliance, participant safety, and continuous quality assurance.
          </p>
        </div>

        {/* 2-Column Regulatory Navigator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Tab Selector List */}
          <div className="lg:col-span-5 space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
              Select Regulatory Standard Mandate:
            </p>
            {STATE_STANDARD_SECTIONS.map((section) => {
              const isActive = activeTab === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveTab(section.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between border ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg'
                      : 'bg-slate-800/80 hover:bg-slate-800 text-slate-200 border-slate-700/80'
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className={`text-[11px] font-extrabold uppercase px-2 py-0.5 rounded ${
                      isActive ? 'bg-slate-950 text-amber-300' : 'bg-slate-900 text-amber-400'
                    }`}>
                      {section.codeRef}
                    </span>
                    <h3 className="text-sm font-bold mt-1 leading-snug">{section.title}</h3>
                  </div>
                  <ChevronRight className={`w-5 h-5 shrink-0 ${isActive ? 'text-slate-950' : 'text-slate-500'}`} />
                </button>
              );
            })}

            {/* State Oversight Badge */}
            <div className="mt-6 bg-slate-800/90 border border-slate-700 rounded-xl p-4 text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <Award className="w-4 h-4" />
                <span>State Regulatory Oversight Agencies</span>
              </div>
              <p className="text-slate-300 leading-normal">
                Licensed and inspected by the <strong className="text-white">California Department of Public Health (CDPH)</strong> and certified by the <strong className="text-white">California Department of Aging (CDA)</strong>.
              </p>
            </div>
          </div>

          {/* Right: Detailed Mandate Viewer */}
          <div className="lg:col-span-7 bg-slate-800 border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 pb-4">
              <div>
                <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-950/80 border border-amber-800 px-2.5 py-1 rounded">
                  {selectedSection.codeRef}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-2">
                  {selectedSection.title}
                </h3>
              </div>
              <div className="bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Verified Compliant</span>
              </div>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-700/60">
              {selectedSection.summary}
            </p>

            <div>
              <h4 className="text-xs font-extrabold text-amber-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Mandatory Regulatory Requirements:
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                {selectedSection.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 bg-slate-900/40 p-3 rounded-lg border border-slate-700/40">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl text-xs text-amber-200 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-amber-400 shrink-0" />
              <div>
                <span className="font-bold text-white block">San Francisco CBAS Audit Quality Guarantee:</span>
                <span>{selectedSection.complianceHighlight}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
