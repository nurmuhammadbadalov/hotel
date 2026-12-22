import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Crown,
  Sun,
  Moon,
  Heart,
  ShieldCheck,
  Menu,
  X,
  Globe,
  Building2,
  BedDouble,
  Image as ImageIcon,
  MessageSquareQuote,
  Home,
  ChevronRight,
} from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";

export default function Navbar({ onOpenFavoritesFilter }) {
  const { theme, toggleTheme, lang, setLang, t, favorites } = useHotel();
  const { showToast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  const navLinks = [
    { href: "#home", label: t.nav.home, icon: Home },
    { href: "#rooms", label: t.nav.rooms, icon: BedDouble },
    { href: "#branches", label: t.nav.branches, icon: Building2 },
    { href: "#gallery", label: t.nav.gallery, icon: ImageIcon },
    { href: "#reviews", label: t.nav.reviews, icon: MessageSquareQuote },
  ];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 transition-all duration-300 border-b border-amber-500/15 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          {/* Left: Sidebar trigger + Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="p-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-zinc-950 transition-all duration-200"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-500/25 group-hover:scale-105 transition-transform">
                <Crown className="w-5 h-5 text-zinc-950" />
              </div>
              <div>
                <span className="font-display text-2xl font-bold tracking-wide bg-gradient-to-r from-amber-600 to-yellow-500 dark:from-amber-200 dark:to-amber-500 bg-clip-text text-transparent">
                  {t.brand}
                </span>
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 hidden sm:block">
                  5★ Luxury Collection
                </p>
              </div>
            </a>
          </div>

          {/* Center Nav (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-500/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Switcher */}
            <div className="hidden sm:flex items-center p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              {["uz", "ru", "en"].map((l) => (
                <button
                  key={l}
                  onClick={() => handleLangChange(l)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold uppercase transition-all ${
                    lang === l
                      ? "bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 shadow-sm"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Favorites Button */}
            <a
              href="#rooms"
              onClick={onOpenFavoritesFilter}
              className="relative p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-amber-500/50 hover:text-amber-500 transition-all"
              title={t.nav.favorites}
            >
              <Heart className="w-4 h-4" />
              {favorites.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-500 text-zinc-950 text-[10px] font-bold flex items-center justify-center shadow">
                  {favorites.length}
                </span>
              )}
            </a>

            {/* Theme Toggle */}
            <button
              onClick={handleThemeToggle}
              className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-amber-400 hover:border-amber-500/50 transition-all"
              title="Dark / Light"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Admin Panel Link */}
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 text-xs sm:text-sm font-semibold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden md:inline">{t.nav.admin}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Luxury Site Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-80 max-w-[85vw] h-full bg-white dark:bg-zinc-950 border-r border-amber-500/20 p-6 flex flex-col justify-between shadow-2xl z-10">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center">
                    <Crown className="w-5 h-5 text-zinc-950" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-amber-100">
                      {t.brand}
                    </h2>
                    <p className="text-[11px] text-amber-600 dark:text-amber-400">
                      {t.tagline}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 space-y-1.5">
                {navLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400 transition-all group"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-amber-500" />
                        {item.label}
                      </span>
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  );
                })}
              </div>

              {/* Mobile Language Picker inside Sidebar */}
              <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-amber-500" /> Til / Язык / Language
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {["uz", "ru", "en"].map((l) => (
                    <button
                      key={l}
                      onClick={() => handleLangChange(l)}
                      className={`py-2 rounded-xl text-xs font-bold uppercase transition-all border ${
                        lang === l
                          ? "bg-amber-500 text-zinc-950 border-amber-500"
                          : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <Link
                to="/admin"
                onClick={() => setSidebarOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-semibold text-sm shadow-lg shadow-amber-500/20"
              >
                <ShieldCheck className="w-4 h-4" />
                {t.nav.admin}
              </Link>
              <p className="text-center text-xs text-zinc-400">
                Osiyo Hotel • VIP Concierge 24/7
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
