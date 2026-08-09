import React from 'react';
import { Tag, MapPin, Clock, Phone, Star, Crown, Sparkles, Scissors, Globe, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import interiorAtelierImg from '../assets/images/voy_interior_atelier_1786293847327.jpg';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-t border-[#F5F5F4]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-semibold">
              The VOY Atelier Heritage
            </span>
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F5F4] tracking-tight mb-6 font-light">
            Bespoke Haute Couture & <span className="italic text-[#C5A059]">Luxury Atelier</span>
          </h2>
          <p className="text-[#F5F5F4]/70 text-sm sm:text-base leading-relaxed font-light max-w-2xl mx-auto">
            {BUSINESS_INFO.description} Built upon a heritage of meticulous tailoring and fine textiles, VOY BOUTIQUE offers exclusive custom dressmaking and bespoke abaya creations in Muharraq, Kingdom of Bahrain.
          </p>
        </div>

        {/* Top Info Cards Grid - 4 Verified Business Information Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {/* Card 1: Category */}
          <div className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-6 relative group hover:border-[#C5A059]/40 transition-all duration-300">
            <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center mb-4 text-[#C5A059]">
              <Tag className="w-5 h-5" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-[#C5A059] mb-1 font-semibold">Business Category</p>
            <p className="text-[#F5F5F4] font-serif text-lg mb-2">{BUSINESS_INFO.category}</p>
            <p className="text-xs text-[#F5F5F4]/60 font-light">Specializing in custom evening gowns, bridal attire, & bespoke abayas.</p>
          </div>

          {/* Card 2: Address */}
          <div className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-6 relative group hover:border-[#C5A059]/40 transition-all duration-300">
            <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center mb-4 text-[#C5A059]">
              <MapPin className="w-5 h-5" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-[#C5A059] mb-1 font-semibold">Exact Address</p>
            <p className="text-[#F5F5F4] font-serif text-base mb-1">{BUSINESS_INFO.address.street}</p>
            <p className="text-xs text-[#F5F5F4]/70">{BUSINESS_INFO.address.block}, {BUSINESS_INFO.address.city}</p>
            <p className="text-xs text-[#C5A059] font-medium mt-2">{BUSINESS_INFO.address.country}</p>
          </div>

          {/* Card 3: Opening Hours */}
          <div className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-6 relative group hover:border-[#C5A059]/40 transition-all duration-300">
            <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center mb-4 text-[#C5A059]">
              <Clock className="w-5 h-5" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-[#C5A059] mb-1 font-semibold">Opening Hours</p>
            <p className="text-[#F5F5F4] font-medium text-xs mb-1">Sat – Thu: 10:00 AM – 10:00 PM</p>
            <p className="text-xs text-[#F5F5F4]/70 mb-2">Friday: 04:00 PM – 10:00 PM</p>
            <span className="inline-block px-2 py-0.5 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] uppercase tracking-widest">
              Verified Schedule
            </span>
          </div>

          {/* Card 4: Rating & Reviews */}
          <div className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-6 relative group hover:border-[#C5A059]/40 transition-all duration-300">
            <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center mb-4 text-[#C5A059]">
              <Star className="w-5 h-5 fill-[#C5A059]" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-[#C5A059] mb-1 font-semibold">Google Rating</p>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl font-serif text-[#F5F5F4]">{BUSINESS_INFO.rating}</span>
              <div className="text-[#C5A059] text-sm">★★★★★</div>
            </div>
            <p className="text-xs text-[#F5F5F4]/70">{BUSINESS_INFO.reviewCount}+ Verified Client Reviews</p>
          </div>
        </div>

        {/* Feature Spotlight Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-[#1A1A1A] border border-[#F5F5F4]/15 p-8 sm:p-12">
          {/* Left Column: Image with Frame */}
          <div className="relative">
            <div className="relative overflow-hidden border border-[#C5A059]/30">
              <img
                src={interiorAtelierImg}
                alt="VOY Boutique Private Salon Lounge"
                className="w-full h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/80 backdrop-blur-md border border-[#C5A059]/30 text-[#F5F5F4]">
                <p className="text-[10px] text-[#C5A059] uppercase tracking-[0.2em] font-semibold mb-1">Muharraq Flagship Atelier</p>
                <p className="text-sm font-serif font-light">Private styling appointments with senior couturiers</p>
              </div>
            </div>
          </div>

          {/* Right Column: Values & Features */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-[#C5A059] text-[10px] tracking-[0.3em] uppercase font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Unrivaled Craftsmanship</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-serif text-[#F5F5F4] font-light leading-tight">
              Where Haute Couture Meets <span className="italic text-[#C5A059]">Personalized Hospitality</span>
            </h3>
            <p className="text-[#F5F5F4]/70 text-sm leading-relaxed font-light">
              At VOY BOUTIQUE, every garment is treated as an individual piece of art. From the initial measurement consultation to final fitting adjustments, our master tailors ensure immaculate drape, comfort, and silhouette perfection.
            </p>

            {/* Feature List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {BUSINESS_INFO.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-[#0A0A0A] border border-[#F5F5F4]/10">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-semibold text-[#F5F5F4] uppercase tracking-wider">{feat.title}</h4>
                    <p className="text-[11px] text-[#F5F5F4]/60 mt-0.5 leading-snug">{feat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
