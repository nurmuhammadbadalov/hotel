import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Star, Building2, BedDouble } from "lucide-react";
import { HERO_IMAGE } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

export default function Hero() {
  const { t, rooms, branches } = useHotel();

  return (
    <section
      id="home"
      className="relative min-h-[88vh] py-16 flex items-center overflow-hidden"
    >
      {/* Background Hero Image (Birinchi rasm kirganda ko'rinib turishi uchun) */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Osiyo Hotel"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/80 to-zinc-950/45 dark:from-zinc-950/95 dark:via-zinc-950/80 dark:to-zinc-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/40" />
      </div>

      {/* Decorative Golden Glow */}
      <div className="absolute top-32 right-20 w-96 h-96 bg-amber-500/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-medium backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight">
            {t.hero.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm sm:text-base shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-0.5 transition-all"
            >
              {t.hero.ctaBook}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md font-semibold text-sm sm:text-base transition-all"
            >
              {t.hero.ctaGallery}
            </Link>
          </div>

          {/* Live Stats Bar */}
          <div className="grid grid-cols-3 gap-4 pt-6 max-w-lg">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="flex items-center gap-2 text-amber-400 mb-1">
                <BedDouble className="w-4 h-4" />
                <span className="text-2xl font-bold text-white">
                  {rooms.length}+
                </span>
              </div>
              <p className="text-xs text-zinc-400">{t.hero.statRooms}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="flex items-center gap-2 text-amber-400 mb-1">
                <Building2 className="w-4 h-4" />
                <span className="text-2xl font-bold text-white">
                  {branches.length}
                </span>
              </div>
              <p className="text-xs text-zinc-400">{t.hero.statBranches}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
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
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-600 opacity-40 blur-lg" />
            <div className="relative rounded-3xl overflow-hidden border border-amber-400/30 bg-zinc-900/90 shadow-2xl">
              <img
                src={HERO_IMAGE}
                alt="Osiyo Hotel Signature"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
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
                  <div className="px-3 py-1.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-sm">
                    5.0 ★
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
