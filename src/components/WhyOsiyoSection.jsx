import React from "react";
import { Link } from "react-router-dom";
import { Shield, Clock, Award, Sparkles, ArrowRight } from "lucide-react";
import { GALLERY_IMAGES } from "../data/hotelData";

const HIGHLIGHTS = [
  {
    icon: Shield,
    title: "24/7 Xavfsizlik & Maxfiylik",
    desc: "Barcha filiallarimizda eng yuqori darajadagi qo‘riqlash va VIP maxfiylik kafolatlanadi.",
  },
  {
    icon: Clock,
    title: "Tezkor Telegram Tasdiqlash",
    desc: "Broningiz 1 daqiqa ichida menejerimizga Telegram orqali yetib boradi va tasdiqlanadi.",
  },
  {
    icon: Award,
    title: "Xalqaro 5★ Standart",
    desc: "Marmar interyerlar, italyan mebellari va eng sara sharqona mehmondo‘stlik.",
  },
  {
    icon: Sparkles,
    title: "Qishki & Bayram Takliflari",
    desc: "Isitiladigan yopiq hovuzlar, issiq SPA va yangi yil bayram dasturlari sizni kutmoqda.",
  },
];

export default function WhyOsiyoSection() {
  const showcase = GALLERY_IMAGES.slice(1, 5);

  return (
    <section className="py-20 bg-white dark:bg-zinc-900/30 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left: 2x2 Luxury Photo Collage */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          {showcase.map((img, i) => (
            <div
              key={img.id}
              className={`rounded-3xl overflow-hidden border border-amber-500/25 shadow-xl group ${
                i % 2 === 1 ? "mt-6" : ""
              }`}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        {/* Right: Editorial Content */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            <Sparkles className="w-3.5 h-3.5" /> Nega Aynan Osiyo Hotel?
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white leading-tight">
            Har Bir Lahzangiz{" "}
            <span className="text-amber-500">Qirollik Darajasida</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Bizning mehmonxonalarimizda siz nafaqat shinam tunash, balki butun O‘zbekiston bo‘ylab unutilmas sayohat taassurotlarini olasiz.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40 transition-colors"
                >
                  <Icon className="w-5 h-5 text-amber-500 mb-2" />
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <Link
              to="/branches"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-all"
            >
              5 ta Filialimizni Ko‘rish
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
