import React, { useState, useMemo } from "react";
import {
  Search,
  Heart,
  Star,
  Users,
  Maximize2,
  MapPin,
  Sparkles,
  Check,
  Crown,
} from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";

export default function RoomsSection({
  onSelectRoom,
  showFavOnly,
  setShowFavOnly,
}) {
  const { rooms, branches, favorites, toggleFavorite, t } = useHotel();
  const { showToast } = useToast();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isFiltering, setIsFiltering] = useState(false);

  const categories = [
    "All",
    "VIP Class",
    "Presidential",
    "Luxury",
    "Suite",
    "Business",
    "Standard",
  ];

  const topVipRooms = useMemo(
    () => rooms.filter((r) => r.category === "VIP Class").slice(0, 3),
    [rooms]
  );

  const triggerSkeleton = () => {
    setIsFiltering(true);
    setTimeout(() => setIsFiltering(false), 240);
  };

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      if (showFavOnly && !favorites.includes(room.id)) return false;
      if (selectedCategory !== "All" && room.category !== selectedCategory)
        return false;
      if (selectedBranch !== "All" && room.branch !== selectedBranch)
        return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          room.name.toLowerCase().includes(q) ||
          room.branch.toLowerCase().includes(q) ||
          room.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [rooms, showFavOnly, favorites, selectedCategory, selectedBranch, searchQuery]);

  const handleFavClick = (room) => {
    const added = toggleFavorite(room.id);
    if (added) {
      showToast(`"${room.name}" sevimlilarga qo‘shildi! ❤️`, "success");
    } else {
      showToast(`"${room.name}" sevimlilardan olib tashlandi`, "info");
    }
  };

  return (
    <section id="rooms" className="py-20 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* TOP 3 VIP CLASS SPOTLIGHT */}
        {!showFavOnly && topVipRooms.length > 0 && (
          <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-amber-950/50 border border-amber-500/35 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-300 text-xs font-bold">
                  <Crown className="w-3.5 h-3.5" /> TOP 3 VIP CLASS
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2">
                  Eng Sara Qirollik VIP Xonalari
                </h3>
              </div>
              <button
                onClick={() => {
                  setSelectedCategory("VIP Class");
                  triggerSkeleton();
                }}
                className="self-start sm:self-auto px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold hover:bg-amber-500 hover:text-zinc-950 transition-all"
              >
                Barcha VIP Xonalar →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {topVipRooms.map((vip, idx) => (
                <div
                  key={vip.id}
                  className="group relative rounded-2xl overflow-hidden bg-zinc-950/80 border border-amber-500/30 hover:border-amber-400 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={vip.image}
                      alt={vip.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 text-xs font-extrabold flex items-center gap-1 shadow-lg">
                      <Crown className="w-3 h-3" /> TOP #{idx + 1} VIP
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                      <span className="truncate text-zinc-200">{vip.branch}</span>
                      <span className="font-bold text-amber-400">${vip.price}/kecha</span>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h4 className="font-display text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                        {vip.name}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                        {vip.description}
                      </p>
                    </div>
                    <button
                      onClick={() => onSelectRoom(vip)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all"
                    >
                      VIP Bron Qilish
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              <Sparkles className="w-3.5 h-3.5" /> Osiyo Collection
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white mt-2">
              {t.rooms.title}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
              {t.rooms.subtitle}
            </p>
          </div>

          <button
            onClick={() => {
              setShowFavOnly(!showFavOnly);
              triggerSkeleton();
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
              showFavOnly
                ? "bg-amber-500 text-zinc-950 border-amber-500 shadow-lg shadow-amber-500/20"
                : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-amber-500/50"
            }`}
          >
            <Heart className={`w-4 h-4 ${showFavOnly ? "fill-zinc-950" : ""}`} />
            {t.rooms.onlyFavorites} ({favorites.length})
          </button>
        </div>

        {/* Filters Row 1: Search & Branch */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-4">
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 text-amber-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.rooms.searchPlaceholder}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="md:col-span-5">
            <select
              value={selectedBranch}
              onChange={(e) => {
                setSelectedBranch(e.target.value);
                triggerSkeleton();
              }}
              className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
            >
              <option value="All">{t.rooms.allBranches}</option>
              {branches.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filters Row 2: Full-width Category Pills (No Clipping) */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                triggerSkeleton();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 shadow-md shadow-amber-500/20"
                  : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40"
              }`}
            >
              {cat === "VIP Class" && <Crown className="w-3.5 h-3.5" />}
              {cat === "All" ? t.rooms.allCategories : cat}
            </button>
          ))}
        </div>

        {/* Rooms Grid */}
        {isFiltering ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-[430px] rounded-3xl bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 skeleton-shimmer"
              />
            ))}
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="text-center py-16 rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800">
            <p className="text-zinc-500 dark:text-zinc-400">{t.rooms.noResults}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room) => {
              const isFav = favorites.includes(room.id);
              return (
                <div
                  key={room.id}
                  className="group rounded-3xl overflow-hidden bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50 shadow-sm hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md flex items-center gap-1 ${
                          room.category === "VIP Class"
                            ? "bg-amber-500 text-zinc-950 border-amber-300 font-bold"
                            : "bg-zinc-950/70 text-amber-400 border-amber-500/30"
                        }`}
                      >
                        {room.category === "VIP Class" && (
                          <Crown className="w-3 h-3" />
                        )}
                        {room.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md text-emerald-300 text-xs font-semibold flex items-center gap-1">
                        <Check className="w-3 h-3" /> {t.rooms.available}
                      </span>
                    </div>

                    <button
                      onClick={() => handleFavClick(room)}
                      aria-label="Favorite"
                      className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all ${
                        isFav
                          ? "bg-amber-500 text-zinc-950 scale-110 shadow-lg"
                          : "bg-zinc-950/60 text-white hover:bg-amber-500 hover:text-zinc-950"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? "fill-zinc-950" : ""}`} />
                    </button>

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-1 text-xs text-zinc-200 truncate">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        {room.branch}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 bg-zinc-950/70 px-2 py-0.5 rounded-lg">
                        <Star className="w-3 h-3 fill-amber-400" /> {room.rating}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-amber-500 transition-colors">
                        {room.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 line-clamp-2">
                        {room.description}
                      </p>

                      <div className="flex items-center gap-4 mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-amber-500" />
                          {room.guests} {t.rooms.guests}
                        </span>
                        <span className="flex items-center gap-1">
                          <Maximize2 className="w-3.5 h-3.5 text-amber-500" />
                          {room.size} m²
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {(room.amenities || []).slice(0, 3).map((am) => (
                          <span
                            key={am}
                            className="px-2.5 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[11px] font-medium text-zinc-600 dark:text-zinc-300"
                          >
                            {am}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                          ${room.price}
                        </span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 ml-1">
                          {t.rooms.perNight}
                        </span>
                      </div>

                      <button
                        onClick={() => onSelectRoom(room)}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-xs sm:text-sm shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all"
                      >
                        {t.rooms.bookNow}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
