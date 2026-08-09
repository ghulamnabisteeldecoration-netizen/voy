import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Calendar, Menu, X, Sparkles, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md py-4 border-b border-[#F5F5F4]/15 shadow-2xl'
          : 'bg-gradient-to-b from-[#0A0A0A]/90 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" id="nav-brand-link" className="group flex items-center gap-3">
            <div className="w-9 h-9 rounded-none border border-[#C5A059] bg-[#0A0A0A] flex items-center justify-center">
              <span className="text-[#C5A059] font-serif font-bold text-lg tracking-tighter">V</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-serif tracking-[0.2em] text-[#F5F5F4] group-hover:text-[#C5A059] transition-colors">
                VOY <span className="italic text-[#C5A059] font-light">Boutique</span>
              </span>
              <span className="text-[9px] tracking-[0.4em] uppercase text-[#C5A059] -mt-1">
                Bahrain • Est. 2018
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-navigation" className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.3em] text-[#F5F5F4]/70 hover:text-[#C5A059] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C5A059] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-get-directions-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C5A059]/40 text-[#F5F5F4] hover:bg-[#C5A059]/10 text-[11px] uppercase tracking-[0.2em] transition-all duration-300"
            >
              <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Get Directions</span>
            </a>

            <button
              onClick={onOpenBooking}
              id="nav-book-consultation-btn"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#C5A059] text-[#0A0A0A] font-bold text-[11px] uppercase tracking-wider hover:bg-white transition-all duration-300 shadow-md"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Fitting</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              id="mobile-nav-call-btn"
              className="p-2 border border-[#C5A059]/40 text-[#C5A059]"
              aria-label="Call Business"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-hamburger-btn"
              className="p-2 text-[#F5F5F4] hover:text-[#C5A059] focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A]/98 border-b border-[#F5F5F4]/15 px-6 pt-4 pb-6 space-y-4 shadow-2xl backdrop-blur-xl animate-fadeIn">
          <div className="flex flex-col space-y-3 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs uppercase tracking-[0.3em] text-[#F5F5F4] hover:text-[#C5A059] py-2 border-b border-[#F5F5F4]/10"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-[#C5A059]/40 text-[#F5F5F4] bg-[#C5A059]/5 text-[11px] tracking-widest uppercase"
            >
              <MapPin className="w-4 h-4 text-[#C5A059]" />
              <span>Get Directions on Google Maps</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#C5A059] text-[#0A0A0A] font-bold text-[11px] tracking-widest uppercase hover:bg-white transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book VIP Styling Consultation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
