import React, { useState } from 'react';
import { CENTER_INFO } from '../data/cbasData';
import { ContactFormData } from '../types';
import { Phone, Printer, Mail, Send, CheckCircle2, User, FileText, AlertCircle, Clock, HeartHandshake } from 'lucide-react';

export const ContactFormSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    phone: '',
    email: '',
    role: 'family_caregiver',
    preferredLanguage: 'English',
    mediCalStatus: 'SFHP (San Francisco Health Plan)',
    participantName: '',
    participantDob: '',
    primaryMedicalConditions: '',
    requestedServices: ['Nursing Care', 'Transportation'],
    message: '',
    preferredContactTime: 'Morning (8am - 12pm)',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const availableServices = [
    'Skilled Nursing Care',
    'Physical & Occupational Therapy',
    'Medical Social Work Counseling',
    'Personal Care & ADL Assistance',
    'Nutritious Hot Meals & Dietitian',
    'Therapeutic Activities & Socialization',
    'Door-to-Door Van Transportation',
  ];

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => {
      const exists = prev.requestedServices.includes(service);
      return {
        ...prev,
        requestedServices: exists
          ? prev.requestedServices.filter((s) => s !== service)
          : [...prev.requestedServices, service],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <section id="contact" className="py-16 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5 text-blue-700" />
            Contact & Referral Desk
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Start Your Intake Inquiry or Referral
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Submit an initial inquiry for yourself or a family member, or fax a physician referral packet directly to our clinical intake specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info & Fax Referral Instructions */}
          <div className="lg:col-span-5 space-y-6">
            {/* Phone & Fax Highlight Box */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800">
              <div className="text-center">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
                  San Francisco CBAS Direct Lines
                </span>
                <h3 className="text-2xl font-black">Intake & Referral Desk</h3>
              </div>

              {/* Center-justified Address & Hours Card */}
              <div className="bg-slate-800/90 rounded-2xl p-5 border border-slate-700 text-center space-y-3">
                <p className="font-bold text-base text-white">
                  1550 Steiner St
                </p>
                <p className="text-sm text-slate-200 font-medium">
                  San Francisco, CA 94115
                </p>
                <p className="text-xs font-semibold text-amber-300">
                  Western Addition / Pacific Heights
                </p>

                <div className="pt-3 border-t border-slate-700 space-y-1">
                  <p className="font-black text-lg text-amber-400">
                    <a href="tel:4159634802" className="hover:underline">415-963-4802</a>
                  </p>
                  <p className="text-xs text-slate-300 font-medium">
                    Fax: 415-839-9564
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-700">
                  <p className="text-xs font-bold text-slate-200">
                    Monday – Friday: 8:00 AM – 4:30 PM
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <a
                  href={`tel:${CENTER_INFO.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black p-3.5 rounded-2xl transition-all shadow"
                >
                  <Phone className="w-5 h-5 shrink-0" />
                  <span>Call {CENTER_INFO.phone}</span>
                </a>

                <a
                  href={`mailto:${CENTER_INFO.email}`}
                  className="flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-750 p-3.5 rounded-2xl border border-slate-700 transition-colors text-slate-200 font-bold text-xs"
                >
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{CENTER_INFO.email}</span>
                </a>
              </div>

              <div className="pt-2 border-t border-slate-800 text-xs text-slate-300 text-center">
                <p className="text-[11px] text-slate-400">Weekend & Evening On-Call Line for Urgent Hospital Discharges.</p>
              </div>
            </div>

            {/* Note for Physicians */}
            <div className="bg-amber-50 dark:bg-amber-950/40 rounded-2xl p-5 border border-amber-200 dark:border-amber-900 text-xs text-amber-950 dark:text-amber-200 space-y-2">
              <h4 className="font-bold text-sm text-amber-900 dark:text-amber-300 flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-700" />
                <span>Physicians & Medical Case Managers</span>
              </h4>
              <p className="leading-relaxed">
                To expedite Medi-Cal plan authorization, please fax the patient's recent History & Physical (H&P) or CBAS referral form to <strong className="text-amber-950 dark:text-amber-100">{CENTER_INFO.fax}</strong>. Our clinical team will handle all Medi-Cal paperwork!
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 dark:border-slate-700">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Online Intake & Inquiry Form
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Please provide basic details below. Our intake specialist will contact you within 1 business day.
                  </p>
                </div>

                {/* Role Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    I am submitting this inquiry as a:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
                    {[
                      { id: 'family_caregiver', label: 'Family Caregiver' },
                      { id: 'senior', label: 'Senior / Participant' },
                      { id: 'physician', label: 'Physician / PCP' },
                      { id: 'case_manager', label: 'Case Manager' },
                    ].map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, role: r.id as any })}
                        className={`p-2.5 rounded-xl border transition-all text-center ${
                          formData.role === r.id
                            ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                            : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-300'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Your Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Jane Doe"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(415) 000-0000"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email & Preferred Language */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Preferred Language
                    </label>
                    <select
                      value={formData.preferredLanguage}
                      onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:outline-none cursor-pointer"
                    >
                      <option value="English">English</option>
                      <option value="Cantonese / Mandarin">Cantonese / Mandarin (粵語/普通話)</option>
                      <option value="Spanish">Spanish (Español)</option>
                      <option value="Tagalog">Tagalog</option>
                      <option value="Russian">Russian</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Medi-Cal Health Plan */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Medi-Cal Plan Status
                  </label>
                  <select
                    value={formData.mediCalStatus}
                    onChange={(e) => setFormData({ ...formData, mediCalStatus: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:outline-none cursor-pointer"
                  >
                    <option value="SFHP (San Francisco Health Plan)">SFHP (San Francisco Health Plan)</option>
                    <option value="Anthem Blue Cross">Anthem Blue Cross</option>
                    <option value="Fee-for-Service Medi-Cal">Fee-for-Service Medi-Cal</option>
                    <option value="Medicare & Medi-Cal Dual Eligible">Medicare & Medi-Cal Dual Eligible</option>
                    <option value="Pending Medi-Cal Application">Pending Medi-Cal Application (Need Help)</option>
                    <option value="Unsure / Private Pay">Unsure / Need Assistance</option>
                  </select>
                </div>

                {/* Requested Services Multi-Select */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Services Needed (Select all that apply):
                  </label>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    {availableServices.map((srv) => {
                      const isChecked = formData.requestedServices.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => handleServiceToggle(srv)}
                          className={`px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
                            isChecked
                              ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                              : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <CheckCircle2 className={`w-3.5 h-3.5 ${isChecked ? 'text-slate-950' : 'text-slate-400'}`} />
                          <span>{srv}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Health Conditions / Comments */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Primary Medical Conditions & Notes
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe health needs, mobility issues, dementia/memory concerns, or doctor referral questions..."
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm py-3.5 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Submitting Inquiry...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Free Intake Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Success Confirmation & Print Receipt */
              <div className="space-y-6 text-center sm:text-left animate-in fade-in-50">
                <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 p-6 rounded-2xl space-y-3">
                  <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto sm:mx-0 shadow">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black text-emerald-950 dark:text-emerald-100">
                    Inquiry Received Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    Thank you, <strong className="text-slate-900 dark:text-white">{formData.fullName}</strong>. Our San Francisco CBAS intake coordinator will review your request and call you at <strong className="text-slate-900 dark:text-white">{formData.phone}</strong> within 1 business day.
                  </p>
                </div>

                {/* Submission Receipt Details */}
                <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-2 text-slate-700 dark:text-slate-300">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Submission Confirmation Record</h4>
                  <p><strong>Submitter Role:</strong> {formData.role.replace('_', ' ').toUpperCase()}</p>
                  <p><strong>Preferred Language:</strong> {formData.preferredLanguage}</p>
                  <p><strong>Medi-Cal Coverage:</strong> {formData.mediCalStatus}</p>
                  <p><strong>Requested Services:</strong> {formData.requestedServices.join(', ')}</p>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <button
                    onClick={handlePrintReceipt}
                    className="bg-slate-900 text-white font-bold text-xs py-3 px-5 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors shadow"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Inquiry Confirmation</span>
                  </button>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs py-3 px-4 rounded-xl hover:bg-slate-300 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
