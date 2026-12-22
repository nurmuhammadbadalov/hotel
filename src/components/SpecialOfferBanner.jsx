import React from "react";
import { Link } from "react-router-dom";
import { Copy, Sparkles, ArrowRight } from "lucide-react";
import { useToast } from "../context/ToastContext";

export default function SpecialOfferBanner() {
  const { showToast } = useToast();

  const copyPromo = () => {
    navigator.clipboard?.writeText("OSIYO20");
    showToast("Promo-kod nusxalandi: OSIYO20 (-20% chegirma) 🎉", "success");
  };

  return (
    <section className="py-12 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-zinc-900 via-zinc-900 to-amber-950/80 border border-amber-500/35 p-8 sm:p-12 shadow-2xl">
          <div className="absolute -right-16 -top-16 w-72 h-72 bg-amber-500/20 rounded-full blur-[90px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" /> Maxsus Taklif
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Birinchi VIP Broningiz Uchun{" "}
                <span className="text-amber-400">20% Chegirma</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                Osiyo Hotel filiallaridan birida 3 kundan ortiq dam oling va bepul SPA hamda aeroport transferiga ega bo‘ling.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={copyPromo}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-amber-400/40 text-amber-300 font-bold text-sm backdrop-blur-md transition-all"
              >
                <Copy className="w-4 h-4" />
                Kod: OSIYO20
              </button>
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/25 hover:scale-[1.02] transition-all"
              >
                Hozir Bron Qilish
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
