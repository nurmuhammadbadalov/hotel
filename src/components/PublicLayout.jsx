import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Crown,
  Home,
  BedDouble,
  Building2,
  Image as ImageIcon,
  MessageSquareQuote,
  Heart,
  ShieldCheck,
  Sun,
  Moon,
  Snowflake,
  Menu,
  X,
} from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";
import Footer from "./Footer";
import ConciergeWidget from "./ConciergeWidget";
import Snowfall from "./Snowfall";

export default function PublicLayout({ children }) {
  const {
    theme,
    toggleTheme,
    snowMode,
    toggleSnowMode,
    lang,
    setLang,
    t,
    favorites,
  } = useHotel();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSnowToggle = () => {
    toggleSnowMode();
    showToast(
      !snowMode ? "Qor rejimi yoqildi ❄️" : "Qor rejimi o‘chirildi",
      "info"
    );
  };

  const handleLangChange = (newLang) => {
    setLang(newLang);
    const labels = { uz: "O‘zbekcha", ru: "Русский", en: "English" };
    showToast(`Til o‘zgartirildi: ${labels[newLang]}`, "info");
  };

  const handleThemeToggle = () => {
    toggleTheme();
    showToast(
      theme === "dark" ? "Yorug‘ rejim yoqildi ☀️" : "Tungi rejim yoqildi 🌙",
      "info"
    );
  };

  const navItems = [
    { to: "/", label: t.nav.home, icon: Home, end: true },
    { to: "/rooms", label: t.nav.rooms, icon: BedDouble },
    { to: "/branches", label: t.nav.branches, icon: Building2 },
    { to: "/gallery", label: t.nav.gallery, icon: ImageIcon },
    { to: "/reviews", label: t.nav.reviews, icon: MessageSquareQuote },
    {
      to: "/favorites",
      label: t.nav.favorites,
      icon: Heart,
      badge: favorites.length,
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col">
      <Snowfall />
      {/* Sleek Luxury Announcement Strip */}
      <div className="bg-zinc-950 border-b border-amber-500/20 text-amber-300/90 text-[11px] font-medium py-1.5 px-4 text-center tracking-wider">
        ✨ Osiyo Hotel VIP — Birinchi bron uchun{" "}
        <span className="text-amber-400 font-bold">20% chegirma</span> • Promo-kod:{" "}
        <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 font-bold">
          OSIYO20
        </span>
      </div>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-amber-500/15 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-xl">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-2">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-500/25 group-hover:scale-105 transition-transform">
              <Crown className="w-4 h-4 text-zinc-950" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold tracking-wide bg-gradient-to-r from-amber-600 to-yellow-500 dark:from-amber-200 dark:to-amber-500 bg-clip-text text-transparent leading-none">
                {t.brand}
              </h1>
              <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mt-0.5 hidden sm:block">
                5★ Luxury Hotels
              </p>
            </div>
          </Link>

          {/* Center Top Navigation Links (Desktop) */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 shadow-md shadow-amber-500/20"
                        : "text-zinc-600 dark:text-zinc-300 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-zinc-950/15 dark:bg-white/15">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Controls: Language + Snow + Theme + Admin Panel */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Language Switcher */}
            <div className="hidden sm:flex items-center p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              {["uz", "ru", "en"].map((l) => (
                <button
                  key={l}
                  onClick={() => handleLangChange(l)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold uppercase transition-all ${
                    lang === l
                      ? "bg-amber-500 text-zinc-950 shadow"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Snow Mode Toggle */}
            <button
              onClick={handleSnowToggle}
              className={`p-2 rounded-xl border transition-all ${
                snowMode
                  ? "bg-sky-500/15 border-sky-400/50 text-sky-400 shadow-sm shadow-sky-500/20"
                  : "bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-sky-400"
              }`}
              title="Qor rejimi (Snow Mode)"
            >
              <Snowflake
                className={`w-4 h-4 ${snowMode ? "animate-spin" : ""}`}
                style={{ animationDuration: "8s" }}
              />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={handleThemeToggle}
              className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-amber-500 hover:border-amber-500/50 transition-all"
              title="Dark / Light"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Admin Panel Button */}
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 text-xs font-bold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.admin}</span>
            </Link>

            {/* Mobile/Tablet Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-500"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Bar */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 space-y-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-amber-500 text-zinc-950"
                          : "bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                      }`
                    }
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </span>
                    {item.badge > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-black/15 dark:bg-white/15">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>

            <div className="flex sm:hidden items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex gap-1">
                {["uz", "ru", "en"].map((l) => (
                  <button
                    key={l}
                    onClick={() => handleLangChange(l)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase ${
                      lang === l
                        ? "bg-amber-500 text-zinc-950"
                        : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>
      <ConciergeWidget />
      <Footer />
    </div>
  );
}
