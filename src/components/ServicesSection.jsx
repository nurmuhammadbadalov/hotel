import React from "react";
import { Sparkles, Car, Utensils, Waves, ConciergeBell } from "lucide-react";

const SERVICES = [
  {
    icon: ConciergeBell,
    title: "24/7 Shaxsiy Butler",
    desc: "Har bir lyuks mehmonimiz uchun kun-u tun shaxsiy yordamchi va VIP xizmat.",
    badge: "VIP Xizmat",
  },
  {
    icon: Waves,
    title: "Sharqona SPA & Hammam",
    desc: "Marmar turk hammomi, isitiladigan infinity hovuz va professional massaj.",
    badge: "Wellness",
  },
  {
    icon: Car,
    title: "VIP Aeroport Transfer",
    desc: "Mercedes-Maybach va premium avtomobillarda aeroportdan kutib olish.",
    badge: "Transfer",
  },
  {
    icon: Utensils,
    title: "Oltin Saroy Restorani",
    desc: "Milliy va Yevropa taomlari, shaxsiy oshpaz va terassada sham yorug‘ida kechki ovqat.",
    badge: "Fine Dining",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-16 bg-white dark:bg-zinc-900/40 border-y border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            <Sparkles className="w-3.5 h-3.5" /> Exclusive Privileges
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white mt-2">
            5★ Qirollik Xizmatlari
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2">
            Osiyo Hotel sizga shunchaki xona emas, balki unutilmas hashamatli turmush tarzini taqdim etadi
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.title}
                className="group p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/60 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-amber-500/10"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-zinc-950 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[11px] font-bold">
                    {srv.badge}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-amber-500 transition-colors">
                  {srv.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                  {srv.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
