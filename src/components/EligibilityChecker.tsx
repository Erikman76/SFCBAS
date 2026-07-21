import React, { useState } from 'react';
import { ELIGIBILITY_QUESTIONS, CENTER_INFO } from '../data/cbasData';
import { CheckCircle2, HelpCircle, ArrowRight, ArrowLeft, RefreshCw, Phone, ShieldCheck, FileText, AlertTriangle } from 'lucide-react';

export const EligibilityChecker: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, { points: number; label: string }>>({});
  const [showResults, setShowResults] = useState<boolean>(false);

  const currentQ = ELIGIBILITY_QUESTIONS[currentStep];

  const handleSelectOption = (questionId: string, option: { label: string; points: number }) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: { points: option.points, label: option.label },
    }));
  };

  const handleNext = () => {
    if (currentStep < ELIGIBILITY_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResults(false);
  };

  const calculateTotalScore = () => {
    return (Object.values(answers) as Array<{ points: number; label: string }>).reduce(
      (acc, curr) => acc + curr.points,
      0
    );
  };

  const totalScore = calculateTotalScore();
  const maxPossibleScore = 11; // 2 + 3 + 3 + 3

  const getResultTier = () => {
    if (totalScore >= 7) {
      return {
        title: "High Likelihood of 100% Medi-Cal Covered CBAS Eligibility",
        badgeColor: "bg-emerald-100 text-emerald-900 border-emerald-300",
        iconColor: "text-emerald-600",
        message: "Based on your responses, the individual strongly meets the primary criteria for San Francisco CBAS under Medi-Cal Managed Care (SFHP / Anthem Blue Cross). Services including nursing care, therapy, meals, and van transportation are 100% covered with no out-of-pocket cost.",
        action: "Proceed to Intake Submission below or call our intake desk directly."
      };
    } else if (totalScore >= 4) {
      return {
        title: "Moderate Eligibility - Clinical Assessment Recommended",
        badgeColor: "bg-amber-100 text-amber-900 border-amber-300",
        iconColor: "text-amber-600",
        message: "The individual appears to qualify for several CBAS services. A brief multidisciplinary intake assessment with our Registered Nurse will confirm Medi-Cal plan authorization and physician referral requirements.",
        action: "Contact our intake team at 415-963-4802 to schedule a free eligibility phone consultation."
      };
    } else {
      return {
        title: "Additional Information or Medi-Cal Application Required",
        badgeColor: "bg-blue-100 text-blue-900 border-blue-300",
        iconColor: "text-blue-600",
        message: "CBAS requires active Medi-Cal coverage and a qualifying medical, cognitive, or physical therapy need. If you do not currently have Medi-Cal, our licensed Social Workers can help you apply!",
        action: "Call 415-963-4802 to speak with our social worker regarding Medi-Cal enrollment assistance."
      };
    }
  };

  const result = getResultTier();

  const scrollToContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="eligibility" className="py-16 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
            Instant Eligibility Check
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Check CBAS Program Eligibility
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Answer 4 simple questions to determine if you or your loved one qualifies for 100% Medi-Cal covered adult day health care at San Francisco CBAS.
          </p>
        </div>

        {/* Questionnaire Box */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8">
          {!showResults ? (
            <div className="space-y-6">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                <span>Question {currentStep + 1} of {ELIGIBILITY_QUESTIONS.length}</span>
                <span className="text-blue-800 dark:text-blue-400">Step {currentStep + 1}: {currentQ.id.replace('_', ' ').toUpperCase()}</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-blue-900 dark:bg-blue-500 h-2.5 transition-all duration-300 rounded-full"
                  style={{ width: `${((currentStep + 1) / ELIGIBILITY_QUESTIONS.length) * 100}%` }}
                ></div>
              </div>

              {/* Question Text */}
              <div className="space-y-2 pt-2">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                  {currentQ.question}
                </h3>
                {currentQ.helpText && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                    <HelpCircle className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{currentQ.helpText}</span>
                  </p>
                )}
              </div>

              {/* Options */}
              <div className="space-y-3 pt-2">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = answers[currentQ.id]?.label === opt.label;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(currentQ.id, opt)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 dark:border-blue-500 ring-2 ring-blue-600 dark:ring-blue-500 shadow-sm'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 dark:border-slate-600'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-4 h-4" />}
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-sm font-bold text-slate-900 dark:text-white block">{opt.label}</span>
                        {opt.explanation && (
                          <span className="text-xs text-slate-500 dark:text-slate-400 block">{opt.explanation}</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Step Navigation Controls */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-700">
                <button
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white disabled:opacity-40 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  onClick={handleNext}
                  disabled={!answers[currentQ.id]}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 disabled:opacity-40 font-black text-sm px-6 py-2.5 rounded-xl shadow transition-all flex items-center gap-2"
                >
                  <span>{currentStep === ELIGIBILITY_QUESTIONS.length - 1 ? 'See Results' : 'Next Question'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Results View */
            <div className="space-y-6 text-center sm:text-left animate-in fade-in-50">
              <div className={`p-4 rounded-2xl border ${result.badgeColor} space-y-2`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-black uppercase tracking-wider">Preliminary Assessment Result</span>
                  <span className="text-xs font-bold px-2.5 py-0.5 bg-white/80 rounded-full">Score: {totalScore} / {maxPossibleScore}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black">{result.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed">{result.message}</p>
              </div>

              {/* Answers Summary */}
              <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Your Response Summary:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 dark:text-slate-300">
                  {(Object.entries(answers) as Array<[string, { points: number; label: string }]>) .map(([key, val]) => (
                    <div key={key} className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
                      <span className="text-slate-400 block font-semibold capitalize">{key.replace('_', ' ')}:</span>
                      <span className="font-bold text-slate-900 dark:text-white">{val.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Triggers */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
                <button
                  onClick={scrollToContact}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm px-6 py-3 rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  <span>Submit Intake Request Now</span>
                </button>

                <a
                  href={`tel:${CENTER_INFO.phone.replace(/[^0-9]/g, '')}`}
                  className="bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm px-5 py-3 rounded-xl transition-all flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call Desk ({CENTER_INFO.phone})</span>
                </a>

                <button
                  onClick={handleReset}
                  className="px-4 py-3 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retake Questionnaire</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
