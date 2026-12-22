import React, { useState } from "react";
import { X, Send, User, Phone, CalendarDays, Sparkles, MapPin } from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";
import { sendBookingToTelegram } from "../services/telegramService";

export default function BookingModal({ room, onClose }) {
  const { t, addBooking } = useHotel();
  const { showToast } = useToast();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [days, setDays] = useState(2);
  const [loading, setLoading] = useState(false);

  if (!room) return null;

  const totalPrice = Number(days || 1) * room.price;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 7) {
      showToast("Iltimos, ism va telefon raqamingizni to‘liq kiriting!", "error");
      return;
    }

    setLoading(true);
    const now = new Date();
    const formattedTime = `${now.toISOString().slice(0, 10)} ${now
      .toTimeString()
      .slice(0, 5)}`;

    const newBooking = {
      id: "BK-" + Math.floor(1000 + Math.random() * 9000),
      customerName: customerName.trim(),
      phone: phone.trim(),
      roomId: room.id,
      roomName: room.name,
      branch: room.branch,
      days: Number(days),
      totalPrice,
      status: "Kutilmoqda",
      createdAt: formattedTime,
    };

    // Admin panelga jonli qo'shish
    addBooking(newBooking);

    // Telegram Bot API ga yuborish
    const tgResult = await sendBookingToTelegram(newBooking);

    setLoading(false);
    if (tgResult.ok) {
      showToast("Bron muvaffaqiyatli yuborildi! Telegramga jo‘natildi ✈️", "success");
    } else {
      showToast(
        "Bron saqlandi! (Telegram API xabari: " + tgResult.error + ")",
        "info"
      );
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg rounded-3xl bg-white dark:bg-zinc-900 border border-amber-500/30 shadow-2xl overflow-hidden animate-modal-pop">
        {/* Room Header */}
        <div className="relative h-40">
          <img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/50 text-white hover:bg-amber-500 hover:text-zinc-950 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
              <MapPin className="w-3.5 h-3.5" /> {room.branch}
            </span>
            <h3 className="font-display text-2xl font-bold text-white">
              {room.name}
            </h3>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <h4 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              {t.booking.title}
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              {t.booking.subtitle}
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1.5">
                {t.booking.nameLabel}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-amber-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.booking.namePlaceholder}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1.5">
                {t.booking.phoneLabel}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-amber-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.booking.phonePlaceholder}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-1.5">
                {t.booking.daysLabel}
              </label>
              <div className="relative">
                <CalendarDays className="w-4 h-4 text-amber-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  min={1}
                  max={60}
                  required
                  value={days}
                  onChange={(e) => setDays(Math.max(1, Number(e.target.value)))}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          {/* Price Summary */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {t.booking.totalLabel} ({days} × ${room.price})
              </p>
              <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                ${totalPrice}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-300 text-xs font-semibold">
              VIP Bron
            </span>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {t.booking.cancel}
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {loading ? t.booking.sending : t.booking.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
