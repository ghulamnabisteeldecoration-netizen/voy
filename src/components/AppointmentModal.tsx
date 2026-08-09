import React, { useState } from 'react';
import { X, Calendar, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPieceName?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  selectedPieceName,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    service: selectedPieceName ? `Inquiry for: ${selectedPieceName}` : 'Custom Haute Couture Fitting',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#D4AF37', '#F3E5AB'],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#12141A] border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 text-amber-400 text-xs uppercase tracking-widest font-semibold mb-2">
          <Sparkles className="w-4 h-4" />
          <span>VOY Concierge</span>
        </div>
        <h3 className="text-2xl font-serif text-white mb-2">
          Book VIP Fitting Session
        </h3>
        <p className="text-xs text-neutral-400 font-light mb-6">
          Schedule a private consultation at our flagship salon in Muharraq.
        </p>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-serif text-white">Appointment Confirmed</h4>
            <p className="text-xs text-neutral-300 leading-relaxed max-w-xs mx-auto">
              Thank you, <span className="text-amber-300">{formData.name}</span>! Our concierge will call <span className="text-amber-300">{formData.phone}</span> shortly to confirm your fitting date.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-amber-500 text-black font-semibold text-xs uppercase tracking-wider hover:bg-amber-400"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ms. Fatima Al-Hassan"
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-neutral-800 text-white text-xs focus:border-amber-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">
                Phone Number / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+973 3XXXXXXX"
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-neutral-800 text-white text-xs focus:border-amber-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">
                Preferred Date
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-neutral-800 text-white text-xs focus:border-amber-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1">
                Service Focus
              </label>
              <input
                type="text"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-neutral-800 text-white text-xs focus:border-amber-400 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-black font-semibold text-xs uppercase tracking-widest shadow-xl shadow-amber-500/20 hover:scale-[1.01] transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Confirm Fitting Request</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
