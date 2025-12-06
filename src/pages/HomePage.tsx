import { useState } from 'react';
import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { TutorsList } from '../components/TutorsList';
import { HowItWorks } from '../components/HowItWorks';
import { Footer } from '../components/Footer';
import { AuthModal } from '../components/AuthModal';
import { BookingModal } from '../components/BookingModal';

export function HomePage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [bookingModalData, setBookingModalData] = useState<{
    isOpen: boolean;
    tutor?: any;
  }>({ isOpen: false });

  const handleBooking = (tutor: any) => {
    setBookingModalData({ isOpen: true, tutor });
  };

  return (
    <>
      <Hero onGetStarted={() => setIsAuthModalOpen(true)} />
      <Features />
      <TutorsList onBook={handleBooking} />
      <HowItWorks />
      <Footer />
      
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
      
      <BookingModal
        isOpen={bookingModalData.isOpen}
        tutor={bookingModalData.tutor}
        onClose={() => setBookingModalData({ isOpen: false })}
      />
    </>
  );
}

