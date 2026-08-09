import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/businessData';
import { GalleryItem } from '../types';
import { Eye, X, Sparkles, ZoomIn, Calendar, Crown } from 'lucide-react';

interface GalleryProps {
  onSelectPiece: (item: GalleryItem) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onSelectPiece }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'couture' | 'abayas' | 'interior' | 'accessories'>('all');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', name: 'All Collections' },
    { id: 'couture', name: 'Haute Couture' },
    { id: 'abayas', name: 'Luxury Abayas' },
    { id: 'interior', name: 'Boutique Atelier' },
    { id: 'accessories', name: 'Fine Accessories' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-t border-[#F5F5F4]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-semibold">
              Exquisite Curations
            </span>
            <span className="w-8 h-[1px] bg-[#C5A059]"></span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F5F4] tracking-tight mb-4 font-light">
            Photo Gallery & <span className="italic text-[#C5A059]">Atelier Showcase</span>
          </h2>
          <p className="text-[#F5F5F4]/70 text-sm sm:text-base font-light">
            Explore our handcrafted evening gowns, luxury abayas, and the lavish salon interior of VOY BOUTIQUE.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 font-semibold ${
                activeCategory === cat.id
                  ? 'bg-[#C5A059] text-[#0A0A0A] shadow-md'
                  : 'bg-[#1A1A1A] text-[#F5F5F4]/70 border border-[#F5F5F4]/10 hover:border-[#C5A059]/40 hover:text-[#C5A059]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveLightbox(item)}
              className={`group relative overflow-hidden cursor-pointer bg-[#1A1A1A] border border-[#F5F5F4]/10 hover:border-[#C5A059]/50 transition-all duration-500 ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <div className="relative aspect-[4/3] w-full h-full overflow-hidden min-h-[280px]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-[#C5A059]/30 text-[#C5A059] text-[9px] uppercase tracking-[0.2em] font-semibold">
                    {item.category}
                  </span>
                </div>

                {/* Hover Action Icon */}
                <div className="absolute top-4 right-4 w-9 h-9 bg-[#C5A059] text-[#0A0A0A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Bottom Caption Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg sm:text-xl font-serif text-[#F5F5F4] mb-1 group-hover:text-[#C5A059] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#F5F5F4]/70 line-clamp-2 font-light">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeLightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-6 animate-fadeIn">
            {/* Modal Container */}
            <div className="relative max-w-4xl w-full bg-[#1A1A1A] border border-[#C5A059]/30 overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
              {/* Close Button */}
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 bg-black/80 border border-[#F5F5F4]/20 text-[#F5F5F4] hover:text-[#C5A059] flex items-center justify-center transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Image View */}
              <div className="md:w-3/5 bg-black flex items-center justify-center relative min-h-[300px]">
                <img
                  src={activeLightbox.imageUrl}
                  alt={activeLightbox.title}
                  className="max-h-[70vh] w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Detail Content */}
              <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#F5F5F4]/15">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] text-[9px] uppercase tracking-[0.2em] font-semibold mb-4">
                    <Crown className="w-3.5 h-3.5" />
                    <span>{activeLightbox.category} Collection</span>
                  </div>

                  <h3 className="text-2xl font-serif text-[#F5F5F4] mb-3">
                    {activeLightbox.title}
                  </h3>

                  <p className="text-[#F5F5F4]/70 text-sm leading-relaxed font-light mb-6">
                    {activeLightbox.caption}
                  </p>

                  <div className="space-y-2 text-xs text-[#F5F5F4]/60 border-t border-[#F5F5F4]/10 pt-4 mb-6">
                    <p><span className="text-[#F5F5F4] font-medium">Location:</span> VOY Boutique Flagship, Muharraq</p>
                    <p><span className="text-[#F5F5F4] font-medium">Customization:</span> Available in bespoke colors & custom sizes</p>
                    <p><span className="text-[#F5F5F4] font-medium">Crafting Period:</span> Tailored within 5–10 business days</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F5F5F4]/10">
                  <button
                    onClick={() => {
                      const piece = activeLightbox;
                      setActiveLightbox(null);
                      onSelectPiece(piece);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C5A059] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest hover:bg-white transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Fitting for This Piece</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
