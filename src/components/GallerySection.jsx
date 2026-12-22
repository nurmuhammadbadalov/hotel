import React, { useState, useMemo } from "react";
import { Image as ImageIcon, X, ZoomIn } from "lucide-react";
import { GALLERY_IMAGES } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

export default function GallerySection() {
  const { t } = useHotel();
  const [activeImage, setActiveImage] = useState(null);
  const [activeTag, setActiveTag] = useState("All");

  const tags = ["All", "Royal Suite", "Pool & Spa", "Fine Dining", "Grand Exterior"];

  const filteredImages = useMemo(() => {
    if (activeTag === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.tag === activeTag);
  }, [activeTag]);

  return (
    <section id="gallery" className="py-20 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            <ImageIcon className="w-3.5 h-3.5" /> Visual Tour ({GALLERY_IMAGES.length} Photos)
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white mt-2">
            {t.gallery.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTag === tag
                  ? "bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 shadow-lg shadow-amber-500/20"
                  : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50"
              }`}
            >
              {tag === "All" ? "Barchasi" : tag}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredImages.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/60 transition-all duration-300 ${
                idx === 0 && activeTag === "All"
                  ? "sm:col-span-2 lg:col-span-2 h-72 sm:h-80"
                  : "h-64 sm:h-80"
              }`}
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                <ZoomIn className="w-4 h-4 text-amber-400" />
              </div>

              <div className="absolute bottom-5 left-5 right-5">
                <span className="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[11px] font-semibold">
                  {item.tag}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-2">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveImage(null)}
        >
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 text-white hover:bg-amber-500 hover:text-zinc-950 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl w-full animate-modal-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.url}
              alt={activeImage.title}
              className="w-full max-h-[80vh] object-contain rounded-3xl border border-amber-500/30 shadow-2xl"
            />
            <div className="text-center mt-4">
              <span className="text-xs uppercase tracking-widest text-amber-400">
                {activeImage.tag}
              </span>
              <h4 className="font-display text-2xl font-bold text-white mt-1">
                {activeImage.title}
              </h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
