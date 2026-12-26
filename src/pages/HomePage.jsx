import React, { useState } from "react";
import PublicLayout from "../components/PublicLayout";
import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import RoomsSection from "../components/RoomsSection";
import WhyOsiyoSection from "../components/WhyOsiyoSection";
import SpecialOfferBanner from "../components/SpecialOfferBanner";
import FaqSection from "../components/FaqSection";
import BookingModal from "../components/BookingModal";

export default function HomePage() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showFavOnly, setShowFavOnly] = useState(false);

  return (
    <PublicLayout>
      <Hero />
      <ServicesSection />
      <RoomsSection
        onSelectRoom={(room) => setSelectedRoom(room)}
        showFavOnly={showFavOnly}
        setShowFavOnly={setShowFavOnly}
      />
      <WhyOsiyoSection />
      <SpecialOfferBanner />
      <FaqSection />

      {selectedRoom && (
        <BookingModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
        />
      )}
    </PublicLayout>
  );
}
