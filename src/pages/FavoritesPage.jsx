import React, { useState } from "react";
import PublicLayout from "../components/PublicLayout";
import RoomsSection from "../components/RoomsSection";
import BookingModal from "../components/BookingModal";

export default function FavoritesPage() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showFavOnly, setShowFavOnly] = useState(true);

  return (
    <PublicLayout>
      <RoomsSection
        onSelectRoom={(room) => setSelectedRoom(room)}
        showFavOnly={showFavOnly}
        setShowFavOnly={setShowFavOnly}
      />
      {selectedRoom && (
        <BookingModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
        />
      )}
    </PublicLayout>
  );
}
