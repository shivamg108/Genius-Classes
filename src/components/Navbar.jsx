import React, { useState, useEffect } from 'react';
import { GraduationCap, Menu, X, PhoneCall, CalendarCheck } from 'lucide-react';

export default function Navbar({ onOpenDemoModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Courses', href: '#courses' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Classrooms', href: '#gallery' },
    { name: 'Toppers', href: '#toppers' },
    { name: 'Faculty', href: '#faculty' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0F2C59]/95 backdrop-blur-md shadow-xl py-2.5 text-white'
          : 'bg-[#0F2C59] py-3.5 text-white border-b border-slate-700/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-slate-900 shadow-md group-hover:scale-105 transition-transform shrink-0">
            <span className="text-2xl font-black">🎓</span>
          </div>
          <div className="shrink-0">
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white font-outfit leading-none">
                GENIUS <span className="text-amber-400">CLASSES</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-300 tracking-wider uppercase font-semibold mt-0.5">
              Nurturing Excellence • Std 1st to 12th
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs xl:text-sm font-bold text-slate-200 hover:text-amber-400 transition-colors whitespace-nowrap px-2 py-1 rounded-md hover:bg-slate-800/40"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Actions */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-200 hover:text-white border border-slate-600 hover:border-amber-400 rounded-xl transition-all whitespace-nowrap bg-slate-800/50"
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
            <span>Call Us</span>
          </a>
          <button
            onClick={onOpenDemoModal}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md hover:shadow-amber-500/20 transition-all flex items-center gap-1.5 whitespace-nowrap transform active:scale-95"
          >
            <CalendarCheck className="w-4 h-4 text-slate-950" />
            <span>Book Free Demo</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:text-white hover:bg-slate-800 focus:outline-none shrink-0"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A1E3F] border-b border-slate-700 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-slate-200 hover:text-amber-400 hover:bg-slate-800/60 px-3 py-2.5 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-700/80 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemoModal();
              }}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 shadow"
            >
              <CalendarCheck className="w-5 h-5" />
              <span>Book Free Demo Class</span>
            </button>
            <a
              href="tel:+919876543210"
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm border border-slate-700"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>Direct Call: +91 98765 43210</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
