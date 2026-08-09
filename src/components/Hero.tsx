import React from 'react';
import { Navigation, Phone, MapPin, Star, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import heroBannerImg from '../assets/images/voy_hero_banner_1786293830227.jpg';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#0A0A0A]">
      {/* Background Hero Image with Dark Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBannerImg}
          alt="VOY Boutique Luxury Salon Bahrain"
          className="w-full h-full object-cover object-center scale-105 animate-subtleZoom opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-transparent to-[#0A0A0A]/90" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Eyebrow Label with Gold Accent Bar */}
        <div className="flex items-center gap-3 mb-6 animate-fadeIn">
          <span className="w-12 h-[1px] bg-[#C5A059]"></span>
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#C5A059] font-medium">
            Est. 2018 • Muharraq, Kingdom of Bahrain
          </span>
          <span className="w-12 h-[1px] bg-[#C5A059]"></span>
        </div>

        {/* Brand Main Editorial Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-light tracking-tight text-[#F5F5F4] mb-6 leading-[0.95]">
          VOY BOUTIQUE
          <br />
          <span className="italic font-normal text-[#C5A059] text-3xl sm:text-5xl md:text-6xl tracking-normal">
            Haute Couture & Atelier
          </span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-[#F5F5F4]/70 max-w-2xl mx-auto font-light leading-relaxed mb-10 tracking-wide">
          {BUSINESS_INFO.tagline}. Discover bespoke haute couture evening gowns, handcrafted luxury abayas, and royal elegance in the heart of Muharraq.
        </p>

        {/* Primary Call to Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {/* Get Directions Button - Gold Solid */}
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-get-directions-btn"
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#C5A059] text-[#0A0A0A] font-bold text-xs uppercase tracking-[0.2em] hover:bg-white transition-all duration-300 shadow-xl"
          >
            <Navigation className="w-4 h-4 text-[#0A0A0A] group-hover:rotate-45 transition-transform duration-300" />
            <span>Get Directions</span>
          </a>

          {/* Book Fitting Button */}
          <button
            onClick={onOpenBooking}
            id="hero-book-fitting-btn"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 border border-[#C5A059]/50 bg-black/40 backdrop-blur-md text-[#F5F5F4] hover:bg-[#C5A059]/15 text-xs uppercase tracking-[0.2em] transition-all duration-300"
          >
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span>Book VIP Fitting</span>
          </button>

          {/* Call Now Button */}
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            id="hero-call-now-btn"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 border border-[#F5F5F4]/20 bg-black/40 backdrop-blur-md text-[#F5F5F4]/80 hover:text-white hover:border-[#F5F5F4]/50 text-xs uppercase tracking-[0.2em] transition-all duration-300"
          >
            <Phone className="w-4 h-4 text-[#C5A059]" />
            <span>Call Atelier</span>
          </a>
        </div>

        {/* Editorial Stats & Verified Highlights Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl border-t border-[#F5F5F4]/15 pt-8 text-left">
          <div className="p-4 border border-[#F5F5F4]/10 bg-[#1A1A1A]/60 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-widest text-[#C5A059] mb-1 font-semibold">Verified Rating</p>
            <p className="text-2xl font-serif text-[#F5F5F4] flex items-center gap-2">
              4.9 <span className="text-xs text-[#C5A059]">★★★★★</span>
            </p>
            <p className="text-[10px] text-[#F5F5F4]/50 uppercase tracking-wider mt-1">128+ Google Reviews</p>
          </div>

          <div className="p-4 border border-[#F5F5F4]/10 bg-[#1A1A1A]/60 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-widest text-[#C5A059] mb-1 font-semibold">Atelier Location</p>
            <p className="text-lg font-serif text-[#F5F5F4]">Muharraq, Bahrain</p>
            <p className="text-[10px] text-[#F5F5F4]/50 uppercase tracking-wider mt-1">Block 218, Avenue 10</p>
          </div>

          <div className="p-4 border border-[#F5F5F4]/10 bg-[#1A1A1A]/60 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-widest text-[#C5A059] mb-1 font-semibold">Atelier Status</p>
            <p className="text-lg font-serif text-[#F5F5F4] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open Today
            </p>
            <p className="text-[10px] text-[#F5F5F4]/50 uppercase tracking-wider mt-1">10:00 AM – 10:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
};
