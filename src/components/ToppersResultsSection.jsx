import React, { useState } from 'react';
import { toppersData, testimonialsData } from '../data/toppersData';
import { Trophy, Star, Award, CheckCircle2, Quote, Sparkles } from 'lucide-react';

export default function ToppersResultsSection() {
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredToppers = toppersData.filter((student) => {
    if (filterCategory === 'All') return true;
    return student.category === filterCategory;
  });

  return (
    <section id="toppers" className="py-16 lg:py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Proven Board Result Record</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-outfit">
            Our Hall of Fame & <span className="text-amber-400">Board Toppers</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Consistent top ranks in 10th SSC State Board and 12th HSC Commerce across English, Semi-English, and Hindi mediums.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-3 mb-10">
          {['All', 'State Board', 'High Marks'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                filterCategory === cat
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              {cat === 'All' ? '🏆 All Toppers' : cat}
            </button>
          ))}
        </div>

        {/* Topper Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredToppers.map((student) => (
            <div
              key={student.id}
              className="bg-slate-800/90 rounded-2xl border border-slate-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 relative group flex flex-col justify-between hover:-translate-y-1"
            >
              {/* Top Medal Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center font-bold">
                <Trophy className="w-5 h-5" />
              </div>

              <div>
                {/* Student Photo & Basic Info */}
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-amber-400 shadow-md"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white font-outfit group-hover:text-amber-400 transition-colors">
                      {student.name}
                    </h3>
                    <p className="text-xs text-amber-300 font-semibold">{student.rank}</p>
                    <span className="inline-block mt-1 bg-slate-700 text-slate-200 text-[11px] font-bold px-2.5 py-0.5 rounded border border-slate-600">
                      {student.medium}
                    </span>
                  </div>
                </div>

                {/* Score Banner */}
                <div className="bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-transparent p-3 rounded-xl border border-amber-500/30 mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-slate-300 font-bold uppercase">Overall Board Marks</div>
                    <div className="text-3xl font-black text-amber-400 font-outfit">{student.percentage}</div>
                  </div>
                  <Sparkles className="w-6 h-6 text-amber-400" />
                </div>

                {/* Standout High-Score Badges */}
                <div className="mb-4">
                  <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">
                    Standout High Scores:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {student.standoutScores.map((scoreObj, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-900 border border-amber-500/40 text-xs font-bold text-slate-200 px-3 py-1 rounded-lg flex items-center gap-1.5 shadow-sm"
                      >
                        <span className="text-slate-300">{scoreObj.subject}:</span>
                        <span className="text-amber-400 font-extrabold">{scoreObj.score}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Student Short Quote */}
              <div className="pt-3 border-t border-slate-700/60 text-xs text-slate-300 italic flex items-start gap-2">
                <Quote className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>"{student.testimonial}"</span>
              </div>
            </div>
          ))}
        </div>

        {/* Parent Testimonials Header */}
        <div className="pt-10 border-t border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
              What Parents & Students Say
            </h3>
            <p className="text-slate-400 text-sm mt-2">
              Real feedback from families across English, Semi-English, and Hindi medium batches.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonialsData.map((t) => (
              <div key={t.id} className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/80 flex flex-col justify-between">
                <div>
                  <div className="flex text-amber-400 mb-3">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-200 text-sm leading-relaxed mb-4">
                    "{t.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{t.parentName}</div>
                    <div className="text-slate-400">{t.studentInfo}</div>
                  </div>
                  <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded text-[10px] font-bold">
                    {t.medium}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
