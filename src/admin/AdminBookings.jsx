import React from "react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";

export default function AdminBookings() {
  const { bookings, updateBookingStatus } = useHotel();
  const { showToast } = useToast();

  const handleStatusChange = (booking, newStatus) => {
    updateBookingStatus(booking.id, newStatus);
    showToast(`${booking.id} holati "${newStatus}" ga o‘zgartirildi`, "success");
  };

  const badgeStyle = (status) => {
    if (status === "Tasdiqlangan")
      return "bg-emerald-500/15 text-emerald-500 border-emerald-500/30";
    if (status === "Bekor qilingan")
      return "bg-rose-500/15 text-rose-500 border-rose-500/30";
    return "bg-amber-500/15 text-amber-500 border-amber-500/30";
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
          Kelib Tushgan Bronlar ({bookings.length})
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Saytdan qilingan har bir yangi bron shu yerda jonli ko‘rinadi
        </p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-950/60 border-b border-zinc-200 dark:border-zinc-800 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-6 py-4">ID & Vaqt</th>
                <th className="px-6 py-4">Mijoz</th>
                <th className="px-6 py-4">Xona & Filial</th>
                <th className="px-6 py-4">Kun / Summa</th>
                <th className="px-6 py-4">Holat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {bookings.map((b) => (
                <tr
                  key={b.id}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                >
                  <td className="px-6 py-4">
                    <p className="font-bold text-amber-600 dark:text-amber-400">
                      {b.id}
                    </p>
                    <p className="text-xs text-zinc-500">{b.createdAt}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-zinc-900 dark:text-white">
                      {b.customerName}
                    </p>
                    <p className="text-xs text-zinc-500">{b.phone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-zinc-800 dark:text-zinc-200">
                      {b.roomName}
                    </p>
                    <p className="text-xs text-zinc-500">{b.branch}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-zinc-900 dark:text-white">
                      ${b.totalPrice}
                    </p>
                    <p className="text-xs text-zinc-500">{b.days} kun</p>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={b.status}
                      onChange={(e) => handleStatusChange(b, e.target.value)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border focus:outline-none cursor-pointer ${badgeStyle(
                        b.status
                      )}`}
                    >
                      <option value="Kutilmoqda">Kutilmoqda</option>
                      <option value="Tasdiqlangan">Tasdiqlangan</option>
                      <option value="Bekor qilingan">Bekor qilingan</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
