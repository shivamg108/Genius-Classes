import React, { useState } from 'react';
import { galleryData } from '../data/galleryData';
import LightboxModal from './LightboxModal';
import { Camera, ZoomIn, ShieldCheck, Monitor, Library, Eye } from 'lucide-react';

export default function ClassroomGallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const handleOpenLightbox = (index) => {
    setActivePhotoIndex(index);
  };

  const handleCloseLightbox = () => {
    setActivePhotoIndex(null);
  };

  const handlePrev = () => {
    setActivePhotoIndex((prev) => (prev === 0 ? galleryData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActivePhotoIndex((prev) => (prev === galleryData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-slate-100 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-[#0F2C59] border border-blue-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Camera className="w-4 h-4 text-amber-500" />
            <span>Infrastructure & Facilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2C59] font-outfit">
            Classroom & <span className="text-amber-500">Campus Gallery</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Designed for safety, focus, and modern learning. Take a visual tour of our AC digital classrooms and study zones.
          </p>
        </div>

        {/* Facility Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">
              <Monitor className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">Smart Touch Boards</div>
              <div className="text-[11px] text-slate-500">75" Interactive Screens</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold shrink-0">
              <Library className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">Doubt Library</div>
              <div className="text-[11px] text-slate-500">Quiet Reference Books</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">24/7 CCTV & Safety</div>
              <div className="text-[11px] text-slate-500">Biometric Attendance</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold shrink-0">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800">100% AC Comfort</div>
              <div className="text-[11px] text-slate-500">Air-Conditioned Halls</div>
            </div>
          </div>
        </div>

        {/* Gallery Photo Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryData.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(index)}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-slate-200 transition-all duration-300 group cursor-pointer relative flex flex-col"
            >
              {/* Image Box */}
              <div className="relative h-56 overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                />

                {/* Hover Overlay Zoom Icon */}
                <div className="absolute inset-0 bg-[#0F2C59]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-bold text-xs">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                  <span>Click to Zoom</span>
                </div>

                {/* Category Badge */}
                <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-sm text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-md border border-slate-700">
                  {item.category}
                </span>
              </div>

              {/* Card Footer Caption */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm font-outfit group-hover:text-amber-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <div className="mt-3 text-[11px] font-bold text-amber-600 flex items-center gap-1">
                  <span>View Full Photo</span> →
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal Trigger */}
      <LightboxModal
        isOpen={activePhotoIndex !== null}
        photo={activePhotoIndex !== null ? galleryData[activePhotoIndex] : null}
        onClose={handleCloseLightbox}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
