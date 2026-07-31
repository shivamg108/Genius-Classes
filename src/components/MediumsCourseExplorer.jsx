import React, { useState } from 'react';
import { coursesData } from '../data/coursesData';
import QuizModal from './QuizModal';
import { BookOpen, Clock, Users, CheckCircle, ArrowRight, Filter, Sparkles, GraduationCap, FileText } from 'lucide-react';

export default function MediumsCourseExplorer({ onOpenDemoModal }) {
  // Only 3 Mediums: English, Semi-English, Hindi (Default: English)
  const [selectedMedium, setSelectedMedium] = useState('English');
  const [activeQuizCourse, setActiveQuizCourse] = useState(null);

  // Filter courses strictly by selected Medium (Lists Class 1 to 10 for that medium)
  const filteredCourses = coursesData.filter((course) => course.medium === selectedMedium);

  const handleOpenQuiz = (course) => {
    setActiveQuizCourse(course);
  };

  const handleCloseQuiz = () => {
    setActiveQuizCourse(null);
  };

  const handleBookDemoFromQuiz = (course) => {
    onOpenDemoModal();
  };

  return (
    <section id="courses" className="py-16 lg:py-24 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-[#0F2C59] border border-blue-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <GraduationCap className="w-4 h-4 text-amber-500" />
            <span>Academic Programs 2026-27</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2C59] tracking-tight font-outfit">
            Explore Classes by <span className="text-amber-500">Medium Track</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Select a medium below to view complete Class 1st to 10th batches, subjects covered, and take standard-specific practice quizzes!
          </p>
        </div>

        {/* Medium Interactive Tab Switcher: EXACTLY 3 MEDIUM TABS ONLY */}
        <div className="flex flex-col items-center gap-4 mb-12">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-amber-500" />
            <span>Select Medium Track</span>
          </div>

          <div className="flex flex-wrap justify-center gap-3 bg-white p-2.5 rounded-2xl shadow-md border border-slate-200/90">
            {[
              { id: 'English', label: '🇬🇧 English Medium', color: 'text-blue-500' },
              { id: 'Semi-English', label: '⚡ Semi-English Medium', color: 'text-amber-500' },
              { id: 'Hindi', label: '🇮🇳 Hindi Medium', color: 'text-emerald-500' },
            ].map((med) => (
              <button
                key={med.id}
                onClick={() => setSelectedMedium(med.id)}
                className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 flex items-center gap-2 ${
                  selectedMedium === med.id
                    ? 'bg-[#0F2C59] text-white shadow-lg shadow-[#0F2C59]/30 ring-2 ring-amber-400'
                    : 'text-slate-700 hover:text-[#0F2C59] hover:bg-slate-100'
                }`}
              >
                <span>{med.label}</span>
              </button>
            ))}
          </div>
          
          <div className="text-xs text-slate-500 font-semibold mt-1">
            Showing all <strong>Class 1st to 10th</strong> batches for <span className="text-[#0F2C59] font-bold">{selectedMedium} Medium</span>:
          </div>
        </div>

        {/* Course Cards Grid: 10 Class Cards for Selected Medium */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1 relative"
            >
              {/* Popular Ribbon */}
              {course.isPopular && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500 to-amber-400 text-slate-950 font-black text-[10px] uppercase px-3 py-1 rounded-bl-xl shadow-sm z-10 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Most Enrolled Batch
                </div>
              )}

              <div className="p-6">
                {/* Card Header Badges */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="bg-[#0F2C59] text-white text-xs font-black px-3.5 py-1 rounded-lg shadow-sm">
                    {course.grade}
                  </span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${course.mediumBadgeColor}`}>
                    {course.medium} Medium
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#0F2C59] font-outfit mb-3 group-hover:text-amber-600 transition-colors">
                  {course.title}
                </h3>

                {/* Batch Details Meta */}
                <div className="space-y-2 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                    <span><strong>Timing:</strong> {course.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-600 shrink-0" />
                    <span><strong>Batch Size:</strong> {course.batchSize}</span>
                  </div>
                </div>

                {/* Subjects Covered */}
                <div className="mb-4">
                  <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-amber-500" /> Subjects Covered:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {course.subjects.map((sub, i) => (
                      <span key={i} className="bg-blue-50 text-[#0F2C59] text-xs font-semibold px-2.5 py-1 rounded-md border border-blue-100">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Batch Key Highlights */}
                <div className="space-y-1.5 border-t border-slate-100 pt-3">
                  {course.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer CTA Buttons: Primary Demo & Secondary Practice Quiz */}
              <div className="p-6 pt-0 space-y-2.5">
                <button
                  onClick={onOpenDemoModal}
                  className="w-full bg-[#0F2C59] hover:bg-[#0A1E3F] text-white font-bold text-xs sm:text-sm py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 group-hover:bg-amber-500 group-hover:text-slate-950"
                >
                  <span>Book Demo for this Batch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleOpenQuiz(course)}
                  className="w-full bg-slate-100 hover:bg-amber-50 text-[#0F2C59] hover:text-amber-900 font-extrabold text-xs py-2.5 rounded-xl border border-slate-300 hover:border-amber-400 transition-all flex items-center justify-center gap-1.5"
                >
                  <FileText className="w-4 h-4 text-amber-500" />
                  <span>Take Practice Quiz Test 📝</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Quiz Modal */}
      <QuizModal
        isOpen={activeQuizCourse !== null}
        course={activeQuizCourse}
        onClose={handleCloseQuiz}
        onBookDemoForCourse={handleBookDemoFromQuiz}
      />
    </section>
  );
}
