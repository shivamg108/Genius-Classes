import React from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

export default function LightboxModal({ isOpen, photo, onClose, onPrev, onNext }) {
  if (!isOpen || !photo) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 text-slate-300 hover:text-white bg-slate-800/80 p-2.5 rounded-full border border-slate-700 hover:bg-slate-700 transition-all"
        aria-label="Close Lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-slate-300 hover:text-white bg-slate-800/80 p-3 rounded-full border border-slate-700 hover:bg-slate-700 transition-all hidden sm:flex"
        aria-label="Previous Image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-slate-300 hover:text-white bg-slate-800/80 p-3 rounded-full border border-slate-700 hover:bg-slate-700 transition-all hidden sm:flex"
        aria-label="Next Image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image Container */}
      <div className="max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col">
        <div className="relative bg-black flex items-center justify-center min-h-[300px] max-h-[70vh]">
          <img
            src={photo.image}
            alt={photo.title}
            className="w-full h-full object-contain max-h-[70vh]"
          />
        </div>

        {/* Caption Info */}
        <div className="p-6 bg-slate-900 border-t border-slate-800 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-2.5 py-1 rounded-md border border-amber-500/30">
              {photo.category}
            </span>
            <h3 className="text-xl font-bold font-outfit mt-2">{photo.title}</h3>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">{photo.description}</p>
          </div>

          <div className="flex items-center gap-2 sm:hidden w-full justify-between pt-2 border-t border-slate-800">
            <button onClick={onPrev} className="px-4 py-2 bg-slate-800 rounded-lg text-xs font-bold text-slate-200">
              ← Prev
            </button>
            <button onClick={onNext} className="px-4 py-2 bg-slate-800 rounded-lg text-xs font-bold text-slate-200">
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
