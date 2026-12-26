import React, { createContext, useContext, useState, useEffect } from "react";
import {
  INITIAL_ROOMS,
  INITIAL_BRANCHES,
  INITIAL_BOOKINGS,
  INITIAL_REVIEWS,
} from "../data/hotelData";
import { translations } from "../data/translations";

const HotelContext = createContext(null);

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function HotelProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    loadStorage("osiyo_theme", "dark")
  );
  const [snowMode, setSnowMode] = useState(() =>
    loadStorage("osiyo_snow", true)
  );
  const [lang, setLang] = useState(() => loadStorage("osiyo_lang", "uz"));
  const [rooms, setRooms] = useState(() =>
    loadStorage("osiyo_rooms_v2", INITIAL_ROOMS)
  );
  const [branches, setBranches] = useState(() =>
    loadStorage("osiyo_branches", INITIAL_BRANCHES)
  );
  const [bookings, setBookings] = useState(() =>
    loadStorage("osiyo_bookings", INITIAL_BOOKINGS)
  );
  const [reviews, setReviews] = useState(() =>
    loadStorage("osiyo_reviews", INITIAL_REVIEWS)
  );
  const [favorites, setFavorites] = useState(() =>
    loadStorage("osiyo_favorites", ["r1"])
  );
  const [isAdminAuth, setIsAdminAuth] = useState(() =>
    loadStorage("osiyo_admin_auth", false)
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("osiyo_theme", JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (snowMode) {
      root.classList.add("snow-active");
    } else {
      root.classList.remove("snow-active");
    }
  }, [snowMode]);

  useEffect(() => {
    localStorage.setItem("osiyo_lang", JSON.stringify(lang));
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("osiyo_rooms_v2", JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    localStorage.setItem("osiyo_branches", JSON.stringify(branches));
  }, [branches]);

  useEffect(() => {
    localStorage.setItem("osiyo_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("osiyo_reviews", JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem("osiyo_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("osiyo_admin_auth", JSON.stringify(isAdminAuth));
  }, [isAdminAuth]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const toggleSnowMode = () =>
    setSnowMode((prev) => {
      const next = !prev;
      localStorage.setItem("osiyo_snow", JSON.stringify(next));
      return next;
    });

  const toggleFavorite = (roomId) => {
    let added = false;
    setFavorites((prev) => {
      if (prev.includes(roomId)) {
        added = false;
        return prev.filter((id) => id !== roomId);
      } else {
        added = true;
        return [...prev, roomId];
      }
    });
    return !favorites.includes(roomId);
  };

  const addBooking = (booking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  const addRoom = (room) => {
    const newRoom = {
      ...room,
      id: "r" + Date.now(),
      rating: room.rating || 4.9,
      available: true,
      amenities: room.amenities || ["Wi-Fi", "Nonushta", "Smart TV", "SPA"],
    };
    setRooms((prev) => [newRoom, ...prev]);
  };

  const updateRoom = (updatedRoom) => {
    setRooms((prev) =>
      prev.map((r) => (r.id === updatedRoom.id ? updatedRoom : r))
    );
  };

  const deleteRoom = (roomId) => {
    setRooms((prev) => prev.filter((r) => r.id !== roomId));
  };

  const addBranch = (branch) => {
    const newBranch = {
      ...branch,
      id: "b" + Date.now(),
      rating: 4.9,
    };
    setBranches((prev) => [...prev, newBranch]);
  };

  const addReview = (review) => {
    const newReview = {
      ...review,
      id: "rev" + Date.now(),
      date: new Date().toISOString().slice(0, 10),
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const deleteReview = (reviewId) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
  };

  const loginAdmin = (username, password) => {
    if (username.trim() === "salom" && password === "0000") {
      setIsAdminAuth(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuth(false);
  };

  const t = translations[lang] || translations.uz;

  return (
    <HotelContext.Provider
      value={{
        theme,
        toggleTheme,
        snowMode,
        toggleSnowMode,
        lang,
        setLang,
        t,
        rooms,
        branches,
        bookings,
        reviews,
        favorites,
        toggleFavorite,
        addBooking,
        updateBookingStatus,
        addRoom,
        updateRoom,
        deleteRoom,
        addBranch,
        addReview,
        deleteReview,
        isAdminAuth,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </HotelContext.Provider>
  );
}

export function useHotel() {
  const ctx = useContext(HotelContext);
  if (!ctx) throw new Error("useHotel must be used within HotelProvider");
  return ctx;
}
