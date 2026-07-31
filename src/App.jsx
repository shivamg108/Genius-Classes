import React, { useState } from 'react';
import HeaderTopBar from './components/HeaderTopBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MediumsCourseExplorer from './components/MediumsCourseExplorer';
import SpecialFeaturesUSP from './components/SpecialFeaturesUSP';
import ClassroomGallery from './components/ClassroomGallery';
import ToppersResultsSection from './components/ToppersResultsSection';
import FacultySection from './components/FacultySection';
import ContactBranchesSection from './components/ContactBranchesSection';
import Footer from './components/Footer';
import DemoBookingModal from './components/DemoBookingModal';
import ToastNotification from './components/ToastNotification';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [toastData, setToastData] = useState(null);

  const handleOpenDemoModal = () => {
    setIsDemoModalOpen(true);
  };

  const handleCloseDemoModal = () => {
    setIsDemoModalOpen(false);
  };

  const handleBookingSuccess = (data) => {
    setToastData(data);
  };

  const handleCloseToast = () => {
    setToastData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-400 selection:text-slate-900 overflow-x-hidden">
      {/* 1. Announcement Top Bar */}
      <HeaderTopBar onOpenDemoModal={handleOpenDemoModal} />

      {/* 2. Sticky Navigation Bar */}
      <Navbar onOpenDemoModal={handleOpenDemoModal} />

      {/* 3. Hero Section */}
      <HeroSection onOpenDemoModal={handleOpenDemoModal} />

      {/* 4. Mediums & Course Explorer */}
      <MediumsCourseExplorer onOpenDemoModal={handleOpenDemoModal} />

      {/* 5. Special Features & Why Choose Us (USP) */}
      <SpecialFeaturesUSP onOpenDemoModal={handleOpenDemoModal} />

      {/* 6. Classroom & Infrastructure Gallery */}
      <ClassroomGallery />

      {/* 7. Toppers & Board Results */}
      <ToppersResultsSection />

      {/* 8. Faculty & Mentors */}
      <FacultySection />

      {/* 9. Contact & Branch Locations */}
      <ContactBranchesSection />

      {/* 10. Footer */}
      <Footer onOpenDemoModal={handleOpenDemoModal} />

      {/* Interactive Modal: Demo Class Booking */}
      <DemoBookingModal
        isOpen={isDemoModalOpen}
        onClose={handleCloseDemoModal}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Instant Toast Notification */}
      <ToastNotification toastData={toastData} onClose={handleCloseToast} />

      {/* Floating WhatsApp Quick Chat Button */}
      <FloatingWhatsApp />
    </div>
  );
}
