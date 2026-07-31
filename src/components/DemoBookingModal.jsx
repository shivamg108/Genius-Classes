import React, { useState } from 'react';
import { X, Calendar, User, Phone, BookOpen, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

export default function DemoBookingModal({ isOpen, onClose, onBookingSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    grade: '10th SSC State Board',
    medium: 'Semi-English',
    branch: 'Main Campus (Station Road)',
    timeSlot: 'Morning Batch (7:00 AM)',
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Student name is required';
    if (!formData.phone.trim() || formData.phone.length < 10) {
      newErrors.phone = 'Valid 10-digit phone number is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const bookingId = 'GC-' + Math.floor(100000 + Math.random() * 900000);

    onBookingSuccess({
      ...formData,
      bookingId,
      visible: true,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="relative max-w-xl w-full bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-[#0F2C59] via-[#0A1E3F] to-slate-900 p-6 border-b border-slate-700 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800/80 p-2 rounded-full border border-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Zero Fee Trial Session</span>
          </div>

          <h3 className="text-2xl font-extrabold font-outfit text-white">
            Book 3 Days Free Demo Class
          </h3>
          <p className="text-slate-300 text-xs mt-1">
            Fill in student details below. No upfront payment required. Experience our teaching quality first!
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-white">
          
          {/* Student Name */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-amber-400" /> Student Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Aarav Sharma"
              className={`w-full bg-slate-800 border ${
                errors.name ? 'border-red-500' : 'border-slate-700'
              } rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 placeholder:text-slate-500`}
            />
            {errors.name && <span className="text-red-400 text-[11px] mt-1 block">{errors.name}</span>}
          </div>

          {/* Parent Phone Number */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-amber-400" /> Parent WhatsApp Mobile Number *
            </label>
            <input
              type="tel"
              name="phone"
              maxLength="10"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. 9876543210"
              className={`w-full bg-slate-800 border ${
                errors.phone ? 'border-red-500' : 'border-slate-700'
              } rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 placeholder:text-slate-500`}
            />
            {errors.phone && <span className="text-red-400 text-[11px] mt-1 block">{errors.phone}</span>}
          </div>

          {/* Grid: Grade & Medium */}
          <div className="grid sm:grid-cols-2 gap-4">
            
            {/* Grade Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Grade / Standard *
              </label>
              <select
                name="grade"
                value={formData.grade}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400"
              >
                <option value="5th-7th Primary">5th - 7th Primary Grade</option>
                <option value="8th SSC State Board">8th SSC State Board</option>
                <option value="9th SSC State Board">9th SSC State Board</option>
                <option value="10th SSC State Board">10th SSC State Board</option>
                <option value="11th Commerce">11th Commerce</option>
                <option value="12th Commerce">12th Commerce</option>
                <option value="11th-12th Science">11th & 12th Science</option>
              </select>
            </div>

            {/* Medium Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Medium Track *
              </label>
              <select
                name="medium"
                value={formData.medium}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-3 text-xs sm:text-sm text-amber-300 font-bold focus:outline-none focus:border-amber-400"
              >
                <option value="English">English Medium</option>
                <option value="Semi-English">Semi-English Medium</option>
                <option value="Hindi">Hindi Medium</option>
              </select>
            </div>

          </div>

          {/* Grid: Preferred Branch & Timing */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" /> Preferred Branch *
              </label>
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-3 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="Main Campus (Station Road)">Main Campus (Station Road)</option>
                <option value="West Branch (College Road)">West Branch (College Road)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Batch Timing Preference
              </label>
              <select
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-3 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="Morning Batch (7:00 AM)">Morning Batch (7:00 AM)</option>
                <option value="Evening Batch (5:00 PM)">Evening Batch (5:00 PM)</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Confirm Free Demo Class Seat</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
