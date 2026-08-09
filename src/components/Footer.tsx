import React from 'react';
import { MapPin, Phone, Clock, Mail, ExternalLink, Instagram, MessageSquare, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Schema.org LocalBusiness JSON-LD structured data for local search SEO
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "name": BUSINESS_INFO.name,
    "description": BUSINESS_INFO.description,
    "image": BUSINESS_INFO.mapsUrl,
    "url": BUSINESS_INFO.website,
    "telephone": BUSINESS_INFO.phoneFormatted,
    "priceRange": "$$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS_INFO.address.street,
      "addressLocality": BUSINESS_INFO.address.city,
      "addressRegion": "Muharraq",
      "addressCountry": "BH"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": BUSINESS_INFO.coordinates.lat,
      "longitude": BUSINESS_INFO.coordinates.lng
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": BUSINESS_INFO.rating.toString(),
      "reviewCount": BUSINESS_INFO.reviewCount.toString()
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        "opens": "10:00",
        "closes": "22:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Friday",
        "opens": "16:00",
        "closes": "22:00"
      }
    ]
  };

  return (
    <footer className="bg-[#070707] text-[#F5F5F4]/70 border-t border-[#F5F5F4]/15 pt-16 pb-12 relative overflow-hidden">
      {/* Inject JSON-LD Schema.org for Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#C5A059] flex items-center justify-center text-[#0A0A0A] font-serif font-bold text-sm">
                V
              </div>
              <span className="text-xl font-serif tracking-[0.25em] text-[#F5F5F4] font-semibold">
                VOY BOUTIQUE
              </span>
            </div>
            <p className="text-xs text-[#F5F5F4]/60 font-light leading-relaxed">
              {BUSINESS_INFO.tagline}. Exclusive haute couture, bespoke evening wear, and fine abayas in Muharraq, Kingdom of Bahrain.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#1A1A1A] border border-[#F5F5F4]/10 text-[#C5A059] hover:border-[#C5A059] flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#1A1A1A] border border-[#F5F5F4]/10 text-[#C5A059] hover:border-[#C5A059] flex items-center justify-center transition-colors"
                aria-label="Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#hero" className="hover:text-[#C5A059] transition-colors">Home Page</a></li>
              <li><a href="#about" className="hover:text-[#C5A059] transition-colors">About The Atelier</a></li>
              <li><a href="#gallery" className="hover:text-[#C5A059] transition-colors">Photo Gallery & Showcase</a></li>
              <li><a href="#location" className="hover:text-[#C5A059] transition-colors">Google Maps Location</a></li>
              <li><a href="#reviews" className="hover:text-[#C5A059] transition-colors">Client Reviews (4.9 ★)</a></li>
              <li><a href="#contact" className="hover:text-[#C5A059] transition-colors">Book VIP Fitting Session</a></li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold mb-4">
              Atelier Location
            </h4>
            <p className="text-xs text-[#F5F5F4]/80 leading-relaxed flex items-start gap-2 font-light">
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.address.formatted}</span>
            </p>
            <p className="text-xs text-[#F5F5F4]/80 flex items-center gap-2 font-light">
              <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
              <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:underline">{BUSINESS_INFO.phoneFormatted}</a>
            </p>
            <p className="text-xs text-[#F5F5F4]/80 flex items-center gap-2 font-light">
              <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
              <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:underline">{BUSINESS_INFO.email}</a>
            </p>
          </div>

          {/* Opening Schedule */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold mb-4">
              Atelier Hours
            </h4>
            <div className="space-y-1.5 text-xs text-[#F5F5F4]/80 font-light">
              <div className="flex justify-between border-b border-[#F5F5F4]/10 pb-1">
                <span>Saturday – Thursday:</span>
                <span className="text-[#C5A059]">10:00 AM – 10:00 PM</span>
              </div>
              <div className="flex justify-between pt-1">
                <span>Friday:</span>
                <span className="text-[#C5A059]">04:00 PM – 10:00 PM</span>
              </div>
            </div>

            <div className="pt-4">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#C5A059]/30 text-[#C5A059] hover:bg-[#C5A059]/10 text-xs uppercase tracking-widest transition-colors font-semibold"
              >
                <span>View Listing on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F5F5F4]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F5F5F4]/40 font-light">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved. Kingdom of Bahrain.</p>
          
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#F5F5F4]/60 hover:text-[#C5A059] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
