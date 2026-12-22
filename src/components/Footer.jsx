import React from "react";
import { Link } from "react-router-dom";
import { Crown, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { useHotel } from "../context/HotelContext";

export default function Footer() {
  const { t } = useHotel();

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center">
              <Crown className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                {t.brand}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.2em] text-amber-400">
                5★ Luxury Hotels
              </p>
            </div>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">{t.footer.desc}</p>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-white">Bog‘lanish</h4>
          <p className="flex items-center gap-2 text-sm text-zinc-400">
            <MapPin className="w-4 h-4 text-amber-400" /> Amir Temur shoh ko‘chasi, 108, Toshkent
          </p>
          <p className="flex items-center gap-2 text-sm text-zinc-400">
            <Phone className="w-4 h-4 text-amber-400" /> +998 71 200 11 01
          </p>
          <p className="flex items-center gap-2 text-sm text-zinc-400">
            <Mail className="w-4 h-4 text-amber-400" /> concierge@osiyohotel.uz
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-white">Boshqaruv</h4>
          <p className="text-sm text-zinc-400">
            Mehmonxona ma'muriyati va statistika tizimiga kirish:
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-400 hover:bg-amber-500 hover:text-zinc-950 font-semibold text-sm transition-all"
          >
            <ShieldCheck className="w-4 h-4" />
            {t.nav.admin}
          </Link>
        </div>
      </div>

      <div className="border-t border-zinc-900 py-5 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Osiyo Hotel. {t.footer.rights}
      </div>
    </footer>
  );
}
