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
    { name: 'Courses & Mediums', href: '#courses' },
    { name: 'Why Genius Classes', href: '#why-us' },
    { name: 'Classrooms', href: '#gallery' },
    { name: 'Toppers & Results', href: '#toppers' },
    { name: 'Faculty', href: '#faculty' },
    { name: 'Branches & Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0F2C59]/95 backdrop-blur-md shadow-lg py-3 text-white'
          : 'bg-[#0F2C59] py-4 text-white border-b border-slate-700/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-slate-900 shadow-md group-hover:scale-105 transition-transform">
            <span className="text-2xl font-black">🎓</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white font-outfit">
                GENIUS <span className="text-amber-400">CLASSES</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-300 tracking-wider uppercase font-semibold">
              Nurturing Excellence • Std 5th to 12th
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-200 hover:text-amber-400 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-400 hover:after:w-full after:transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-200 hover:text-white border border-slate-600 hover:border-amber-400 rounded-lg transition-all"
          >
            <PhoneCall className="w-4 h-4 text-amber-400" />
            <span>Call Us</span>
          </a>
          <button
            onClick={onOpenDemoModal}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-lg shadow-md hover:shadow-amber-500/20 transition-all flex items-center gap-2 transform active:scale-95"
          >
            <CalendarCheck className="w-4 h-4 text-slate-950" />
            <span>Book Free Demo</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:text-white hover:bg-slate-800 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A1E3F] border-b border-slate-700 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-amber-400 hover:bg-slate-800/60 px-3 py-2 rounded-md transition-colors"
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
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-lg flex items-center justify-center gap-2 shadow"
            >
              <CalendarCheck className="w-5 h-5" />
              <span>Book Free Demo Class</span>
            </button>
            <a
              href="tel:+919876543210"
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm"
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
