import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const messageText = 'Hello Genius Classes, I am interested in a Free Demo Class for [English / Hindi / Semi-English] medium.';
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(messageText)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group animate-pulse-glow"
      aria-label="Chat with Genius Classes on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 fill-white text-emerald-500" />
      
      {/* Tooltip on Hover */}
      <span className="absolute right-16 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md border border-slate-700">
        WhatsApp Enquiry Quick Chat
      </span>
    </a>
  );
}
