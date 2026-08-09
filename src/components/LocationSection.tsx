import React, { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Compass, Clock, Phone, ExternalLink, Copy, Check, Car, Plane } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

export const LocationSection: React.FC = () => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.address.formatted);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  const mapCenter = {
    lat: BUSINESS_INFO.coordinates.lat,
    lng: BUSINESS_INFO.coordinates.lng,
  };

  return (
    <section id="location" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-t border-[#F5F5F4]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-semibold">
              Kingdom of Bahrain Flagship
            </span>
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F5F4] tracking-tight mb-4 font-light">
            Visit <span className="italic text-[#C5A059]">VOY BOUTIQUE</span>
          </h2>
          <p className="text-[#F5F5F4]/70 text-sm sm:text-base font-light">
            Conveniently situated in Muharraq, Kingdom of Bahrain with direct access from Sheikh Hamad Causeway.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Address & Location Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary Address Card */}
            <div className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="flex items-start justify-between mb-6">
                <div className="w-10 h-10 bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
                  <MapPin className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#F5F5F4]/20 bg-black/40 text-[#F5F5F4] text-xs transition-colors hover:border-[#C5A059]"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold mb-2">Verified Address</p>
              <p className="text-2xl text-[#F5F5F4] font-serif mb-1">{BUSINESS_INFO.name}</p>
              <p className="text-[#F5F5F4]/70 text-sm leading-relaxed mb-4 font-light">
                {BUSINESS_INFO.address.formatted}
              </p>

              {/* Coordinates */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/60 border border-[#F5F5F4]/10 text-[11px] text-[#F5F5F4]/60 font-mono mb-6">
                <span className="text-[#C5A059] font-sans font-semibold">GPS:</span>
                <span>{BUSINESS_INFO.coordinates.lat.toFixed(6)}, {BUSINESS_INFO.coordinates.lng.toFixed(6)}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#F5F5F4]/10">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="location-get-directions-btn"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C5A059] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest hover:bg-white transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70" />
                </a>
              </div>
            </div>

            {/* Nearby Landmarks Card */}
            <div className="bg-[#1A1A1A] border border-[#F5F5F4]/10 p-6 shadow-xl">
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-semibold mb-4 flex items-center gap-2">
                <Car className="w-4 h-4" />
                <span>Nearby Landmarks & Access</span>
              </h4>
              <ul className="space-y-3">
                {BUSINESS_INFO.landmarks.map((landmark, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs text-[#F5F5F4]/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] shrink-0 mt-1.5" />
                    <span>{landmark}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Google Map Canvas */}
          <div className="lg:col-span-7">
            <div className="bg-[#1A1A1A] border border-[#F5F5F4]/15 p-2 sm:p-3 shadow-2xl relative overflow-hidden h-[480px] sm:h-[540px]">
              {Boolean(API_KEY) ? (
                <APIProvider apiKey={API_KEY} version="weekly">
                  <Map
                    defaultCenter={mapCenter}
                    defaultZoom={16}
                    mapId="VOY_BOUTIQUE_MAP"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <AdvancedMarker position={mapCenter} title={BUSINESS_INFO.name}>
                      <Pin background="#C5A059" glyphColor="#0A0A0A" borderColor="#FFFFFF" />
                    </AdvancedMarker>
                  </Map>
                </APIProvider>
              ) : (
                /* Interactive Google Map Embed fallback */
                <div className="w-full h-full overflow-hidden relative">
                  <iframe
                    title="VOY BOUTIQUE Google Maps Location"
                    src={`https://maps.google.com/maps?q=${BUSINESS_INFO.coordinates.lat},${BUSINESS_INFO.coordinates.lng}&z=16&output=embed`}
                    className="w-full h-full border-0 filter brightness-90 contrast-105"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  {/* Floating Map Label Badge */}
                  <div className="absolute top-4 left-4 p-3 bg-[#0A0A0A]/95 backdrop-blur-md border border-[#C5A059]/40 text-[#F5F5F4] shadow-xl flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#C5A059] flex items-center justify-center text-[#0A0A0A] font-bold font-serif">
                      V
                    </div>
                    <div>
                      <p className="text-xs font-serif font-bold text-[#F5F5F4]">VOY BOUTIQUE</p>
                      <p className="text-[10px] text-[#C5A059]">Block 218, Muharraq, Bahrain</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
