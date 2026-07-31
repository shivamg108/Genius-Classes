import React from 'react';
import { facultyData } from '../data/facultyData';
import { UserCheck, Award, GraduationCap, BookOpen, Crown, CheckCircle } from 'lucide-react';

export default function FacultySection() {
  return (
    <section id="faculty" className="py-16 lg:py-24 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-[#0F2C59] border border-blue-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <UserCheck className="w-4 h-4 text-amber-500" />
            <span>Expert Educator Team</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2C59] font-outfit">
            Learn From Experienced <span className="text-amber-500">Mentors & Directors</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Our faculty comprises Board Examiners, Chartered Accountants, and Master's degree rankers dedicated to student success across all 3 medium tracks.
          </p>
        </div>

        {/* Faculty Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facultyData.map((teacher) => (
            <div
              key={teacher.id}
              className={`bg-white rounded-2xl border transition-all duration-300 shadow-md hover:shadow-xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1 relative ${
                teacher.isFounder
                  ? 'border-amber-400/80 ring-2 ring-amber-400/30'
                  : 'border-slate-200'
              }`}
            >
              {/* Founder / Director Standout Top Badge */}
              {teacher.isFounder && (
                <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs px-3 py-1 rounded-lg shadow-md flex items-center gap-1.5 border border-amber-300">
                  <Crown className="w-3.5 h-3.5 text-slate-950 fill-slate-950" />
                  <span>{teacher.badgeText}</span>
                </div>
              )}

              <div>
                {/* Faculty Photo */}
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                  
                  {/* Experience Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="bg-slate-900/80 backdrop-blur-sm text-amber-400 text-xs font-bold px-2.5 py-1 rounded-md border border-slate-700">
                      {teacher.experience}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  {/* Name & Role */}
                  <h3 className="text-xl font-extrabold text-[#0F2C59] font-outfit group-hover:text-amber-600 transition-colors">
                    {teacher.name}
                  </h3>
                  <p className="text-xs font-bold text-amber-600 uppercase tracking-wider mt-0.5">
                    {teacher.role}
                  </p>

                  {/* Qualifications */}
                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-700 bg-slate-100 p-2.5 rounded-lg font-medium border border-slate-200">
                    <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
                    <span><strong>Qualification:</strong> {teacher.qualification}</span>
                  </div>

                  {/* Subject Specialization */}
                  <div className="mt-3">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-amber-500" /> Subject Specialization:
                    </div>
                    <p className="text-xs font-bold text-slate-800">
                      {teacher.subject}
                    </p>
                  </div>

                  {/* Mediums Expertise */}
                  <div className="mt-3">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Medium Expertise:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {teacher.mediums.map((med, idx) => (
                        <span
                          key={idx}
                          className="bg-blue-50 text-[#0F2C59] text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200"
                        >
                          {med} Medium
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Inspiring Quote Footer */}
              <div className="p-6 pt-0">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-[11px] text-slate-600 italic">
                  "{teacher.quote}"
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
