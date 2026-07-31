import React from 'react';
import { Phone, Mail, MapPin, Heart, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenDemoModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs sm:text-sm pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎓</span>
              <span className="font-extrabold text-2xl tracking-tight text-white font-outfit">
                GENIUS <span className="text-amber-400">CLASSES</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Empowering students with strong academic foundations across English, Semi-English, and Hindi medium tracks for Std 5th to 12th Board Exams.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenDemoModal}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-lg shadow transition-all"
              >
                Book Free Demo Class
              </button>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base font-outfit">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-amber-400 transition-colors">Home Banner</a></li>
              <li><a href="#courses" className="hover:text-amber-400 transition-colors">Courses & Medium Explorer</a></li>
              <li><a href="#why-us" className="hover:text-amber-400 transition-colors">Why Choose Genius Classes</a></li>
              <li><a href="#gallery" className="hover:text-amber-400 transition-colors">Campus Infrastructure Gallery</a></li>
              <li><a href="#toppers" className="hover:text-amber-400 transition-colors">SSC & Board Toppers</a></li>
              <li><a href="#faculty" className="hover:text-amber-400 transition-colors">Faculty & Founders</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Branch Locations & Contact</a></li>
            </ul>
          </div>

          {/* Col 3: Medium Tracks */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base font-outfit">Medium Tracks Covered</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                <span>English Medium (5th - 12th Board)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                <span>Semi-English Medium (Special Language Bridge)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Hindi Medium (सुलभ नोट्स व संकल्पना)</span>
              </li>
              <li className="flex items-center gap-2 pt-2">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                <span>11th & 12th Commerce Accounts & Economics</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                <span>11th & 12th Science & MHT-CET Prep</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base font-outfit">Contact Information</h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Station Road & College Road Branches, Main City</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-amber-400 font-bold">+91 98765 43210</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>admissions@geniusclasses.edu</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 Genius Classes Academy. All rights reserved.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-amber-400" />
          </button>
        </div>

      </div>
    </footer>
  );
}
