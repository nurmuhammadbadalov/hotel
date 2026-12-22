import React, { useState } from "react";
import { Building2, Plus, UserCheck, Phone, MapPin } from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";

export default function AdminBranches() {
  const { branches, addBranch } = useHotel();
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [manager, setManager] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [roomsCount, setRoomsCount] = useState(20);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !manager.trim()) return;
    addBranch({
      name: name.trim(),
      city: city.trim() || "Toshkent",
      address: address.trim() || "Markaziy ko‘cha",
      manager: manager.trim(),
      phone: phone.trim(),
      roomsCount: Number(roomsCount),
    });
    showToast("Yangi filial va menejer qo‘shildi! 🏢", "success");
    setName("");
    setCity("");
    setAddress("");
    setManager("");
    setPhone("+998 ");
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      {/* Branches List */}
      <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
        {branches.map((b, idx) => (
          <div
            key={b.id}
            className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-bold">
                Filial #{idx + 1}
              </span>
              <span className="text-xs font-semibold text-zinc-500">
                {b.roomsCount} xona
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
              {b.name}
            </h3>
            <div className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
              <p className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-amber-500" />
                Menejer: <strong className="text-zinc-900 dark:text-zinc-200">{b.manager}</strong>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500" />
                {b.city}, {b.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500" />
                {b.phone}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Branch Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-amber-500/25 space-y-4"
      >
        <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Building2 className="w-5 h-5 text-amber-500" />
          Yangi Filial Qo‘shish
        </h3>

        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Filial nomi (Masalan: Osiyo Hotel — Farg‘ona)"
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
        />
        <input
          type="text"
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Shahar"
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
        />
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Manzil"
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
        />
        <input
          type="text"
          required
          value={manager}
          onChange={(e) => setManager(e.target.value)}
          placeholder="Menejer / Sotuvchi F.I.Sh"
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Telefon"
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
        />
        <input
          type="number"
          min={5}
          value={roomsCount}
          onChange={(e) => setRoomsCount(e.target.value)}
          placeholder="Xonalar soni"
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
        />

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm"
        >
          <Plus className="w-4 h-4" />
          Qo‘shish
        </button>
      </form>
    </div>
  );
}
