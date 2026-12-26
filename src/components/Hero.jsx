import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Star,
  Building2,
  BedDouble,
  MapPin,
  Users,
  Search,
  Award,
} from "lucide-react";
import { HERO_IMAGE } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

export default function Hero() {
  const { t, rooms, branches } = useHotel();
  const navigate = useNavigate();
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [guests, setGuests] = useState(2);

  return (
    <section
      id="home"
      className="relative min-h-[90vh] py-14 sm:py-20 flex items-center overflow-hidden"
    >
      {/* Background Hero Image (Kirganda darhol ko'rinadigan rasm) */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Osiyo Hotel"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/80 to-zinc-950/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/45" />
      </div>

      {/* Decorative Golden Ambient Glows */}
      <div className="absolute top-24 right-20 w-96 h-96 bg-amber-500/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-16 left-10 w-80 h-80 bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-12">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-lg shadow-amber-500/10">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.06] tracking-tight">
              <span className="text-gold-gradient">Osiyo Hotel</span>
              <span className="block text-white/95 mt-1 text-3xl sm:text-5xl lg:text-6xl">
                {t.hero.title.replace("Osiyo Hotel — ", "")}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm sm:text-base shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-0.5 transition-all"
              >
                {t.hero.ctaBook}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl luxury-glass hover:bg-white/15 text-white border border-white/20 font-semibold text-sm sm:text-base transition-all"
              >
                {t.hero.ctaGallery}
              </Link>
            </div>

            {/* Live Stats Bar */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div className="p-4 rounded-2xl luxury-glass border border-white/10 hover:border-amber-500/40 transition-colors">
                <div className="flex items-center gap-2 text-amber-400 mb-1">
                  <BedDouble className="w-4 h-4" />
                  <span className="text-2xl font-bold text-white">
                    {rooms.length}+
                  </span>
                </div>
                <p className="text-xs text-zinc-400">{t.hero.statRooms}</p>
              </div>
              <div className="p-4 rounded-2xl luxury-glass border border-white/10 hover:border-amber-500/40 transition-colors">
                <div className="flex items-center gap-2 text-amber-400 mb-1">
                  <Building2 className="w-4 h-4" />
                  <span className="text-2xl font-bold text-white">
                    {branches.length}
                  </span>
                </div>
                <p className="text-xs text-zinc-400">{t.hero.statBranches}</p>
              </div>
              <div className="p-4 rounded-2xl luxury-glass border border-white/10 hover:border-amber-500/40 transition-colors">
                <div className="flex items-center gap-2 text-amber-400 mb-1">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="text-2xl font-bold text-white">4.9</span>
                </div>
                <p className="text-xs text-zinc-400">{t.hero.statRating}</p>
              </div>
            </div>
          </div>

          {/* Right Showcase Card featuring the Entry Image */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative animate-float-slow">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-600 opacity-45 blur-lg" />
              <div className="relative rounded-3xl overflow-hidden border border-amber-400/40 bg-zinc-900/90 shadow-2xl">
                <img
                  src={HERO_IMAGE}
                  alt="Osiyo Hotel Signature"
                  className="w-full h-[430px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-zinc-950/75 border border-amber-400/40 backdrop-blur-md flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  5★ Luxury Award 2026
                </div>

                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                        Flagship Palace
                      </span>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Osiyo Hotel — Tashkent
                      </h3>
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 font-bold text-sm shadow-lg">
                      5.0 ★
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Luxury Quick-Search Bar */}
        <div className="p-4 sm:p-5 rounded-3xl luxury-glass border border-amber-500/30 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-zinc-950/60 border border-white/10">
            <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                Filialni tanlang
              </p>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-white focus:outline-none cursor-pointer"
              >
                <option value="All" className="bg-zinc-900">
                  Barcha 5 ta filial
                </option>
                {branches.map((b) => (
                  <option key={b.id} value={b.name} className="bg-zinc-900">
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="md:col-span-4 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-zinc-950/60 border border-white/10">
            <Users className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                Mehmonlar soni
              </p>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-transparent text-sm font-semibold text-white focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n} className="bg-zinc-900">
                    {n} mehmon
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="md:col-span-3">
            <button
              onClick={() => navigate("/rooms")}
              className="w-full flex items-center justify-center gap-2 py-4 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/25 hover:shadow-amber-500/45 hover:scale-[1.01] transition-all"
            >
              <Search className="w-4 h-4" />
              Xona Qidirish
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
