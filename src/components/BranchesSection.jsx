import React from "react";
import { Building2, MapPin, Phone, UserCheck, Star } from "lucide-react";
import { useHotel } from "../context/HotelContext";

export default function BranchesSection() {
  const { branches, t } = useHotel();

  return (
    <section
      id="branches"
      className="py-20 bg-white dark:bg-zinc-900/50 border-y border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            <Building2 className="w-3.5 h-3.5" /> Osiyo Network
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white mt-2">
            {t.branches.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2">
            {t.branches.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((branch, idx) => (
            <div
              key={branch.id}
              className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 text-zinc-950 font-bold flex items-center justify-center shadow-lg shadow-amber-500/20">
                  0{idx + 1}
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500" /> {branch.rating}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-amber-500 transition-colors">
                {branch.name}
              </h3>

              <div className="mt-4 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>
                    {t.branches.manager}:{" "}
                    <strong className="text-zinc-800 dark:text-zinc-200">
                      {branch.manager}
                    </strong>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{branch.phone}</span>
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs font-semibold">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {branch.city}
                </span>
                <span className="text-amber-600 dark:text-amber-400">
                  {branch.roomsCount} {t.branches.rooms}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
