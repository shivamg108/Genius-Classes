import React from 'react';
import { CheckCircle2, X, MessageSquare, Sparkles } from 'lucide-react';

export default function ToastNotification({ toastData, onClose }) {
  if (!toastData || !toastData.visible) return null;

  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    `Hello Genius Classes, I just submitted a Demo Class Booking.\nReference ID: ${toastData.bookingId}\nStudent Name: ${toastData.name}\nGrade: ${toastData.grade}\nMedium: ${toastData.medium}\nBranch: ${toastData.branch}`
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full bg-slate-900 text-white rounded-2xl p-5 border border-amber-400 shadow-2xl animate-bounce-short">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Booking Confirmed!
            </div>
            <h4 className="text-sm font-extrabold font-outfit text-white">
              Thank You, {toastData.name}!
            </h4>
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-3 text-xs text-slate-300 bg-slate-800 p-3 rounded-xl border border-slate-700 space-y-1">
        <div><strong>Booking Ref:</strong> <span className="text-amber-300 font-mono">{toastData.bookingId}</span></div>
        <div><strong>Grade & Medium:</strong> {toastData.grade} ({toastData.medium} Medium)</div>
        <div><strong>Campus Branch:</strong> {toastData.branch}</div>
      </div>

      <div className="mt-4 flex gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow"
        >
          <MessageSquare className="w-4 h-4 text-emerald-100" />
          <span>Send Booking to WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
