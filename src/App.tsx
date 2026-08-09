import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { LocationSection } from './components/LocationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { GalleryItem } from './types';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<GalleryItem | null>(null);

  const handleSelectPiece = (piece: GalleryItem) => {
    setSelectedPiece(piece);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-white font-sans selection:bg-amber-500 selection:text-black">
      {/* Sticky Header Navigation */}
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenBooking={() => setBookingModalOpen(true)} />

        {/* About Section */}
        <About />

        {/* Gallery Section */}
        <Gallery onSelectPiece={handleSelectPiece} />

        {/* Location & Interactive Google Map Section */}
        <LocationSection />

        {/* Verified Google Reviews Section */}
        <ReviewsSection />

        {/* Contact & Fitting Appointment Section */}
        <ContactSection initialSelectedPiece={selectedPiece?.title} />
      </main>

      {/* Footer */}
      <Footer />

      {/* VIP Fitting Appointment Modal */}
      <AppointmentModal
        isOpen={bookingModalOpen}
        onClose={() => {
          setBookingModalOpen(false);
          setSelectedPiece(null);
        }}
        selectedPieceName={selectedPiece?.title}
      />
    </div>
  );
}
