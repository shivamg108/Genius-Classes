import React from 'react';
import { uspsData } from '../data/uspsData';
import { Users, Languages, FileCheck2, BookOpen, UserCheck, Award, CheckCircle2 } from 'lucide-react';

const iconMap = {
  Users: Users,
  Languages: Languages,
  FileCheck2: FileCheck2,
  BookOpen: BookOpen,
  UserCheck: UserCheck,
  Award: Award
};

export default function SpecialFeaturesUSP({ onOpenDemoModal }) {
  return (
    <section id="why-us" className="py-16 lg:py-24 bg-[#0F2C59] text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Why Parents & Students Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 font-outfit">
            The <span className="text-amber-400">Genius Classes Advantage</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            We combine personal student care, board exam expertise, and language-friendly teaching methods to ensure every student excels.
          </p>
        </div>

        {/* Structured Grid Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {uspsData.map((usp) => {
            const IconComponent = iconMap[usp.iconName] || Users;
            return (
              <div
                key={usp.id}
                className="bg-slate-800/80 rounded-2xl border border-slate-700/80 p-7 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden flex flex-col justify-between"
              >
                {/* Top Accent Line */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${usp.highlightColor}`}></div>

                <div>
                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-700/80 border border-slate-600 flex items-center justify-center text-amber-400 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="bg-slate-700/50 text-slate-300 text-[11px] font-bold px-2.5 py-1 rounded-md border border-slate-600">
                      {usp.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-3 font-outfit group-hover:text-amber-300 transition-colors">
                    {usp.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {usp.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-700/60 flex items-center gap-2 text-xs font-semibold text-amber-400">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Verified Institute Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 text-slate-950 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-extrabold font-outfit">
              Want to Experience Our Teaching Method First-Hand?
            </h3>
            <p className="text-slate-900 text-sm mt-1 font-medium">
              Attend 3 Days of Free Demo Classes in your preferred medium before confirming admission.
            </p>
          </div>
          <button
            onClick={onOpenDemoModal}
            className="bg-slate-950 hover:bg-slate-900 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all shrink-0 active:scale-95"
          >
            Claim 3-Day Free Demo
          </button>
        </div>

      </div>
    </section>
  );
}
