import React from 'react';
import { SAMPLE_DAILY_SCHEDULE } from '../data/cbasData';
import { Clock, Sun, Coffee, Activity, Smile, Utensils, Music, Heart, Bus, ShieldCheck } from 'lucide-react';

export const DailyScheduleSection: React.FC = () => {
  const getScheduleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun': return <Sun className="w-5 h-5 text-amber-500" />;
      case 'Coffee': return <Coffee className="w-5 h-5 text-amber-700" />;
      case 'Activity': return <Activity className="w-5 h-5 text-blue-600" />;
      case 'Smile': return <Smile className="w-5 h-5 text-emerald-600" />;
      case 'Utensils': return <Utensils className="w-5 h-5 text-orange-600" />;
      case 'Music': return <Music className="w-5 h-5 text-indigo-600" />;
      case 'Heart': return <Heart className="w-5 h-5 text-rose-600" />;
      case 'Bus': return <Bus className="w-5 h-5 text-sky-600" />;
      default: return <Clock className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section id="schedule" className="py-16 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
            Structured Program Routine
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            A Typical Day at San Francisco CBAS
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Our daily program offers a harmonious balance of nursing oversight, physical therapy, cognitive enrichment, hot meals, and social enjoyment from 8:00 AM to 3:30 PM.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative border-l-2 border-blue-200 dark:border-blue-900 ml-4 sm:ml-32 space-y-6">
          {SAMPLE_DAILY_SCHEDULE.map((item, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-8 group">
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-slate-800 border-4 border-blue-900 dark:border-blue-500 shadow-sm group-hover:scale-125 transition-transform"></div>

              {/* Time Label for larger screens */}
              <div className="hidden sm:block absolute -left-32 top-1 w-24 text-right text-xs font-black text-blue-900 dark:text-blue-400">
                {item.time}
              </div>

              {/* Schedule Card */}
              <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all flex items-start gap-4">
                <div className="p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-700 shrink-0">
                  {getScheduleIcon(item.icon)}
                </div>
                <div className="space-y-1">
                  <div className="sm:hidden text-xs font-black text-blue-900 dark:text-blue-400 mb-1">
                    {item.time}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
