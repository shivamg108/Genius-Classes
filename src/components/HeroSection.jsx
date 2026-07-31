import React from 'react';
import { Calendar, MessageSquare, Award, Users, CheckCircle2, Star, Sparkles, BookOpen } from 'lucide-react';

export default function HeroSection({ onOpenDemoModal }) {
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    'Hello Genius Classes, I am interested in a Free Demo Class for [English / Hindi / Semi-English] medium.'
  )}`;

  return (
    <section id="hero" className="relative bg-gradient-to-b from-[#0F2C59] via-[#0A1E3F] to-slate-900 text-white pt-10 pb-16 lg:py-20 overflow-hidden">
      {/* Background Decorative Lighting Circles */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Medium Badges Ribbon */}
            <div className="inline-flex items-center gap-2 flex-wrap justify-center lg:justify-start bg-slate-800/80 border border-slate-700/80 p-1.5 rounded-2xl shadow-inner">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider px-2">Medium Tracks:</span>
              <span className="bg-blue-600/30 text-blue-300 border border-blue-500/40 text-xs font-bold px-3 py-1 rounded-xl">
                English Medium
              </span>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold px-3 py-1 rounded-xl">
                Semi-English Medium
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold px-3 py-1 rounded-xl">
                Hindi Medium
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight font-outfit">
              Building Strong Academic <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200">
                Foundations for Bright Futures
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Premier Coaching Institute for <strong>Std 5th to 10th (SSC State Board / CBSE)</strong> & 
              <strong> 11th - 12th Commerce & Science</strong>. Empowering students with small batch sizes, medium-specific teaching, and board exam mastery.
            </p>

            {/* Quick Bullet Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-xl mx-auto lg:mx-0 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Max 25 Students Batch</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>5 Board Prelims Test</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Printed Easy Notes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>1-on-1 Doubt Classes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Monthly Parent PTM</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>CA & M.Sc Faculty</span>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onOpenDemoModal}
                className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-base px-8 py-4 rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all flex items-center justify-center gap-3 group transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Calendar className="w-5 h-5 text-slate-950 group-hover:scale-110 transition-transform" />
                <span>Book Free Demo Class</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base px-7 py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-3 border border-emerald-500/50 hover:border-emerald-400"
              >
                <MessageSquare className="w-5 h-5 text-emerald-200 fill-emerald-200/30" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-8 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/60 text-center lg:text-left">
                <div className="text-2xl font-black text-amber-400 font-outfit">15+ Yrs</div>
                <div className="text-xs text-slate-400 font-medium">Teaching Legacy</div>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/60 text-center lg:text-left">
                <div className="text-2xl font-black text-amber-400 font-outfit">5,000+</div>
                <div className="text-xs text-slate-400 font-medium">Students Mentored</div>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/60 text-center lg:text-left">
                <div className="text-2xl font-black text-amber-400 font-outfit">98.4%</div>
                <div className="text-xs text-slate-400 font-medium">Top SSC Result 2025</div>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/60 text-center lg:text-left">
                <div className="text-2xl font-black text-amber-400 font-outfit">100%</div>
                <div className="text-xs text-slate-400 font-medium">Board Passing Record</div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Image Banner & Floating Badges */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500 to-blue-600 rounded-3xl blur opacity-30 animate-pulse"></div>

              {/* Main Image Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-800">
                <img
                  src="/assets/hero_banner.png"
                  alt="Genius Classes Students Learning"
                  className="w-full h-[400px] sm:h-[460px] object-cover"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>

                {/* Bottom Image Caption */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-700 text-white flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-amber-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> SSC 2025 Board Results
                    </div>
                    <div className="text-sm font-extrabold font-outfit">Aarav Sharma - 98.40%</div>
                    <div className="text-[11px] text-slate-300">Semi-English Medium • Math: 100/100</div>
                  </div>
                  <span className="bg-amber-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-md">
                    #1 Ranker
                  </span>
                </div>
              </div>

              {/* Floating Badge Top-Left */}
              <div className="absolute -top-4 -left-4 bg-slate-900 border border-slate-700 p-3 rounded-2xl shadow-xl hidden sm:flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Accredited</div>
                  <div className="text-xs font-extrabold text-white">#1 Local Institute</div>
                </div>
              </div>

              {/* Floating Badge Right */}
              <div className="absolute top-1/3 -right-5 bg-slate-900/95 border border-slate-700 p-3 rounded-2xl shadow-xl hidden sm:flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  <span className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900 bg-blue-600 text-white text-xs font-bold flex items-center justify-center">A</span>
                  <span className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900 bg-emerald-600 text-white text-xs font-bold flex items-center justify-center">R</span>
                  <span className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900 bg-amber-500 text-slate-900 text-xs font-bold flex items-center justify-center">N</span>
                </div>
                <div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                  <div className="text-[11px] text-slate-300 font-semibold">4.9/5 Parent Rating</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
