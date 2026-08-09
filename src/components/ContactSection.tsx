import React, { useState } from 'react';
import { Phone, MapPin, Clock, Mail, Globe, Navigation, Send, CheckCircle2, Calendar, Sparkles, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BUSINESS_INFO } from '../data/businessData';

interface ContactSectionProps {
  initialSelectedPiece?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialSelectedPiece }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    timeSlot: '11:00 AM - 12:00 PM',
    serviceType: initialSelectedPiece ? `Inquiry for: ${initialSelectedPiece}` : 'Custom Haute Couture Gown',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Launch celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C5A059', '#F5F5F4', '#0A0A0A'],
    });
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-t border-[#F5F5F4]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-semibold">
              Connect With Us
            </span>
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F5F4] tracking-tight mb-4 font-light">
            Contact & <span className="italic text-[#C5A059]">VIP Appointments</span>
          </h2>
          <p className="text-[#F5F5F4]/70 text-sm sm:text-base font-light">
            Book a private fitting session at our Muharraq salon or reach out directly to our couture team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Info & Action Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-6 sm:p-8 shadow-2xl space-y-6">
              <h3 className="text-xl font-serif text-[#F5F5F4] mb-2">Boutique Headquarters</h3>

              {/* Phone Clickable */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold">Phone Contact</h4>
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="text-[#F5F5F4] text-base font-medium hover:text-[#C5A059] transition-colors block"
                  >
                    {BUSINESS_INFO.phoneFormatted}
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#C5A059] hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>WhatsApp VIP Line (+973 3940 8822)</span>
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold">Address</h4>
                  <p className="text-[#F5F5F4] text-sm leading-relaxed font-light">
                    {BUSINESS_INFO.address.formatted}
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold">Hours</h4>
                  <p className="text-[#F5F5F4] text-xs font-light">Sat – Thu: 10:00 AM – 10:00 PM</p>
                  <p className="text-[#F5F5F4]/70 text-xs font-light">Friday: 04:00 PM – 10:00 PM</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold">Email Concierge</h4>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-[#F5F5F4] text-xs hover:text-[#C5A059] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              {/* Call & Directions Action Buttons */}
              <div className="pt-4 border-t border-[#F5F5F4]/10 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] hover:bg-[#C5A059]/20 text-xs uppercase tracking-widest font-semibold transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-[#C5A059] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest hover:bg-white transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-6 sm:p-10 shadow-2xl relative">
              <div className="flex items-center gap-2 text-[#C5A059] text-[10px] uppercase tracking-[0.3em] font-semibold mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Reserve Your Private Salon Session</span>
              </div>
              <h3 className="text-2xl font-serif text-[#F5F5F4] mb-6">
                Book a VIP Styling & Fitting Consultation
              </h3>

              {submitted ? (
                <div className="p-8 bg-[#C5A059]/10 border border-[#C5A059]/30 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 bg-[#C5A059] text-[#0A0A0A] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-serif text-[#F5F5F4]">Consultation Request Confirmed</h4>
                  <p className="text-[#F5F5F4]/80 text-xs max-w-md mx-auto leading-relaxed font-light">
                    Thank you, <span className="text-[#C5A059] font-semibold">{formData.name}</span>! Our concierge team will contact you shortly at <span className="text-[#C5A059]">{formData.phone}</span> to confirm your private salon appointment on <span className="text-[#C5A059]">{formData.date || 'your selected date'}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        date: '',
                        timeSlot: '11:00 AM - 12:00 PM',
                        serviceType: 'Custom Haute Couture Gown',
                        notes: '',
                      });
                    }}
                    className="px-6 py-2.5 border border-[#C5A059]/40 text-[#C5A059] text-xs uppercase tracking-widest hover:bg-[#C5A059]/10 transition-colors"
                  >
                    Book Another Session
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#F5F5F4]/60 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Her Highness / Shaikha / Ms. Layla"
                        className="w-full px-4 py-3 bg-black/60 border border-[#F5F5F4]/15 text-[#F5F5F4] text-xs focus:border-[#C5A059] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#F5F5F4]/60 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+973 3XXXXXXX"
                        className="w-full px-4 py-3 bg-black/60 border border-[#F5F5F4]/15 text-[#F5F5F4] text-xs focus:border-[#C5A059] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#F5F5F4]/60 mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-3 bg-black/60 border border-[#F5F5F4]/15 text-[#F5F5F4] text-xs focus:border-[#C5A059] outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#F5F5F4]/60 mb-1">
                        Preferred Time Slot
                      </label>
                      <select
                        value={formData.timeSlot}
                        onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                        className="w-full px-4 py-3 bg-black/60 border border-[#F5F5F4]/15 text-[#F5F5F4] text-xs focus:border-[#C5A059] outline-none transition-colors"
                      >
                        <option value="10:30 AM - 12:00 PM">Morning (10:30 AM – 12:00 PM)</option>
                        <option value="02:00 PM - 04:00 PM">Afternoon (02:00 PM – 04:00 PM)</option>
                        <option value="05:00 PM - 07:00 PM">Evening (05:00 PM – 07:00 PM)</option>
                        <option value="08:00 PM - 09:30 PM">Night (08:00 PM – 09:30 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#F5F5F4]/60 mb-1">
                      Service / Atelier Inquiry
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full px-4 py-3 bg-black/60 border border-[#F5F5F4]/15 text-[#F5F5F4] text-xs focus:border-[#C5A059] outline-none transition-colors"
                    >
                      <option value="Custom Haute Couture Gown">Custom Haute Couture Evening Gown</option>
                      <option value="Bespoke Abaya Collection">Bespoke Abaya & Kaftan Tailoring</option>
                      <option value="Bridal Couture Consultation">Bridal Couture & Trousseau Design</option>
                      <option value="General Fitting & Measurements">General Fitting & Custom Measurements</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#F5F5F4]/60 mb-1">
                      Custom Requests / Style Notes
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Mention event date, fabric preferences, or specific measurements..."
                      className="w-full px-4 py-3 bg-black/60 border border-[#F5F5F4]/15 text-[#F5F5F4] text-xs focus:border-[#C5A059] outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-[#C5A059] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest hover:bg-white transition-all duration-300"
                  >
                    <Send className="w-4 h-4" />
                    <span>Confirm Fitting Appointment</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
