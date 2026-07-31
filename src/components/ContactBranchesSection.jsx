import React, { useState } from 'react';
import { branchesData } from '../data/branchesData';
import { MapPin, Phone, Mail, Clock, Navigation, Send, CheckCircle2, Building2 } from 'lucide-react';

export default function ContactBranchesSection() {
  const [queryForm, setQueryForm] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (queryForm.name && queryForm.phone) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setQueryForm({ name: '', phone: '', message: '' });
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-[#0F2C59] border border-blue-200 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Building2 className="w-4 h-4 text-amber-500" />
            <span>Visit Our Campuses</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2C59] font-outfit">
            Branch Locations & <span className="text-amber-500">Contact Us</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            Visit our state-of-the-art coaching campuses or call our counselors to schedule a campus tour.
          </p>
        </div>

        {/* Branch Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {branchesData.map((b) => (
            <div
              key={b.id}
              className="bg-slate-50 rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-xl font-extrabold text-[#0F2C59] font-outfit">
                    {b.name}
                  </h3>
                  {b.isHeadOffice && (
                    <span className="bg-amber-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-md">
                      Head Office
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">{b.address}</p>
                      <p className="text-slate-500 text-xs mt-0.5">Landmark: {b.landmark}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                    <div>
                      <a href={`tel:${b.phonePrimary}`} className="font-bold hover:text-amber-600">
                        {b.phonePrimary}
                      </a>
                      <span className="text-slate-400 mx-2 font-normal">/</span>
                      <a href={`tel:${b.phoneSecondary}`} className="hover:text-amber-600">
                        {b.phoneSecondary}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                    <a href={`mailto:${b.email}`} className="hover:underline">
                      {b.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>{b.hours}</span>
                  </div>
                </div>
              </div>

              {/* Action: Google Maps Button */}
              <div className="pt-6 mt-6 border-t border-slate-200">
                <a
                  href={b.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#0F2C59] hover:bg-[#0A1E3F] text-white font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Navigation className="w-4 h-4 text-amber-400" />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Contact Form & Direct Map Box */}
        <div className="bg-slate-900 rounded-3xl p-8 lg:p-10 text-white shadow-xl grid lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-amber-400 text-xs font-extrabold uppercase tracking-wider">
              Have Questions?
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-outfit text-white">
              Send an Instant Academic Enquiry
            </h3>
            <p className="text-slate-300 text-sm">
              Our counseling team will reach out to you within 2 business hours with fee structures, timetables, and batch details.
            </p>

            {submitted && (
              <div className="bg-emerald-500/20 border border-emerald-500/50 p-4 rounded-xl text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Thank you! Your enquiry has been received. We will call you shortly.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <input
                type="text"
                required
                placeholder="Parent / Student Name *"
                value={queryForm.name}
                onChange={(e) => setQueryForm({ ...queryForm, name: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
              <input
                type="tel"
                required
                maxLength="10"
                placeholder="Mobile Number *"
                value={queryForm.phone}
                onChange={(e) => setQueryForm({ ...queryForm, phone: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
              <textarea
                rows="3"
                placeholder="Message / Questions (e.g. 10th Semi-English Batch fee...)"
                value={queryForm.message}
                onChange={(e) => setQueryForm({ ...queryForm, message: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Quick Enquiry</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-6 h-full min-h-[300px] bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 relative flex items-center justify-center p-6 text-center">
            <div className="space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <MapPin className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold font-outfit text-white">Interactive Map Location</h4>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Located near Railway Station & College Road for easy transport access for all local students.
              </p>
              <a
                href="https://maps.google.com/?q=Genius+Classes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors border border-slate-600"
              >
                Open Google Maps App
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
