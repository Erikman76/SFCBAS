import React, { useState } from 'react';
import { INTAKE_STEPS, CENTER_INFO } from '../data/cbasData';
import { FileText, Phone, Printer, CheckCircle2, Clock, Users, ArrowRight, Download, ShieldCheck } from 'lucide-react';

export const IntakeProcedureSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const currentIntake = INTAKE_STEPS.find((s) => s.stepNumber === activeStep) || INTAKE_STEPS[0];

  const handlePrintChecklist = () => {
    window.print();
  };

  return (
    <section id="intake" className="py-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5 text-emerald-700" />
            Clear Admission & Intake Roadmap
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            5 Simple Steps to CBAS Enrollment
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Our intake team guides family members, physicians, and case managers through every step of clinical assessment and Medi-Cal plan authorization.
          </p>
        </div>

        {/* Horizontal Step Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-8">
          {INTAKE_STEPS.map((step) => {
            const isActive = activeStep === step.stepNumber;
            return (
              <button
                key={step.stepNumber}
                onClick={() => setActiveStep(step.stepNumber)}
                className={`p-3 sm:p-4 rounded-xl text-left transition-all border ${
                  isActive
                    ? 'bg-blue-900 text-white border-blue-800 shadow-md ring-2 ring-blue-700'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center ${
                    isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}>
                    {step.stepNumber}
                  </span>
                  <Clock className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                </div>
                <h3 className="text-xs sm:text-sm font-bold line-clamp-2 mt-1">
                  {step.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Panel */}
        <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-black text-amber-800 dark:text-amber-400 uppercase tracking-widest">
                <span>Step {currentIntake.stepNumber} of 5</span>
                <span>•</span>
                <span>Est. Time: {currentIntake.estimatedTimeframe}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {currentIntake.title}
              </h3>
              <p className="text-sm font-bold text-blue-900 dark:text-blue-400">
                {currentIntake.subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {currentIntake.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Action Checklist & Deliverables:
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {currentIntake.checklistItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-400 pt-2">
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-700" />
                <span>Lead Party: <strong className="text-slate-900 dark:text-white">{currentIntake.responsibleParty}</strong></span>
              </div>
            </div>
          </div>

          {/* Right Action Box & Fax Instruction */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 space-y-5 shadow-sm">
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Printer className="w-5 h-5 text-amber-700" />
                <span>Physicians & Referral Partners</span>
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Primary Care Physicians (PCPs), hospital discharge planners, and health plan case managers can submit CBAS referrals directly via fax or phone.
              </p>
            </div>

            <div className="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-xl border border-amber-200 dark:border-amber-900 space-y-2 text-xs text-amber-900 dark:text-amber-200">
              <div className="flex items-center justify-between font-bold">
                <span>Direct Fax Line:</span>
                <span className="text-sm font-black">{CENTER_INFO.fax}</span>
              </div>
              <div className="flex items-center justify-between font-bold">
                <span>Intake Phone Desk:</span>
                <span className="text-sm font-black">{CENTER_INFO.phone}</span>
              </div>
              <p className="text-[11px] text-amber-800 dark:text-amber-300 pt-1 border-t border-amber-200/80 dark:border-amber-900">
                Please attach patient's recent History & Physical (H&P) or medication list for expedited authorization.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <button
                onClick={handlePrintChecklist}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Print Intake Checklist for Doctor Visit</span>
              </button>

              <a
                href={`tel:${CENTER_INFO.phone.replace(/[^0-9]/g, '')}`}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Intake Specialist Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
