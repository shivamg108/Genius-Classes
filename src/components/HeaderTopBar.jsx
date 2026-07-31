import React from 'react';
import { Phone, Mail, Sparkles, MapPin } from 'lucide-react';

export default function HeaderTopBar({ onOpenDemoModal }) {
  return (
    <div className="bg-[#0A1E3F] text-white text-xs sm:text-sm py-2 px-4 border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        {/* Left: Medium Highlights Badge */}
        <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
          <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full font-semibold border border-amber-500/30 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Admissions Open 2026-27
          </span>
          <span className="text-slate-300 font-medium hidden sm:inline">|</span>
          <span className="text-slate-200 font-medium">
            Multi-Medium Coaching Track: 
            <span className="text-blue-300 font-bold ml-1">English</span> • 
            <span className="text-amber-300 font-bold mx-1">Semi-English</span> • 
            <span className="text-emerald-300 font-bold">Hindi Medium</span>
          </span>
        </div>

        {/* Right: Direct Contact & Fast Action */}
        <div className="flex items-center gap-4 text-slate-300">
          <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-semibold">+91 98765 43210</span>
          </a>
          <span className="hidden md:inline text-slate-600">|</span>
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-blue-400" />
            <span>Station Road & College Road Branches</span>
          </div>
          <button
            onClick={onOpenDemoModal}
            className="hidden sm:inline-block bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-xs px-3 py-1 rounded transition-colors shadow-sm"
          >
            Book Free Demo
          </button>
        </div>
      </div>
    </div>
  );
}
