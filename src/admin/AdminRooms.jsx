import React, { useState } from "react";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";

const EMPTY_FORM = {
  name: "",
  image: "",
  price: 180,
  branch: "Osiyo Hotel — Toshkent City",
  category: "Luxury",
  guests: 2,
  size: 55,
  description: "",
};

export default function AdminRooms() {
  const { rooms, branches, addRoom, updateRoom, deleteRoom } = useHotel();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openAdd = () => {
    setEditingRoom(null);
    setForm({
      ...EMPTY_FORM,
      branch: branches[0]?.name || EMPTY_FORM.branch,
    });
    setModalOpen(true);
  };

  const openEdit = (room) => {
    setEditingRoom(room);
    setForm({
      name: room.name,
      image: room.image,
      price: room.price,
      branch: room.branch,
      category: room.category,
      guests: room.guests || 2,
      size: room.size || 55,
      description: room.description || "",
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.image.trim()) return;

    if (editingRoom) {
      updateRoom({
        ...editingRoom,
        ...form,
        price: Number(form.price),
        guests: Number(form.guests),
        size: Number(form.size),
      });
      showToast("Xona ma'lumotlari yangilandi! ✨", "success");
    } else {
      addRoom({
        ...form,
        price: Number(form.price),
        guests: Number(form.guests),
        size: Number(form.size),
      });
      showToast("Yangi xona muvaffaqiyatli qo‘shildi! 🏨", "success");
    }
    setModalOpen(false);
  };

  const handleDelete = (room) => {
    deleteRoom(room.id);
    showToast(`"${room.name}" o‘chirildi`, "info");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
            Xonalar Ro‘yxati ({rooms.length})
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Yangi xona qo‘shish, narx va ma'lumotlarni tahrirlash
          </p>
        </div>

        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/20"
        >
          <Plus className="w-4 h-4" />
          Yangi xona qo‘shish
        </button>
      </div>

      {/* Rooms Table */}
      <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-950/60 border-b border-zinc-200 dark:border-zinc-800 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-6 py-4">Xona</th>
                <th className="px-6 py-4">Filial</th>
                <th className="px-6 py-4">Toifa</th>
                <th className="px-6 py-4">Narx</th>
                <th className="px-6 py-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {rooms.map((room) => (
                <tr
                  key={room.id}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-14 h-11 rounded-xl object-cover border border-zinc-200 dark:border-zinc-700"
                      />
                      <div>
                        <p className="font-semibold text-zinc-900 dark:text-white">
                          {room.name}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {room.guests} mehmon • {room.size} m²
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-300">
                    {room.branch}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-semibold">
                      {room.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-amber-600 dark:text-amber-400">
                    ${room.price}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => openEdit(room)}
                        className="p-2 rounded-xl bg-sky-500/10 text-sky-500 hover:bg-sky-500 hover:text-white transition-colors"
                        title="Tahrirlash"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(room)}
                        className="p-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors"
                        title="O‘chirish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />
          <form
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white dark:bg-zinc-900 border border-amber-500/30 p-6 shadow-2xl space-y-4 animate-modal-pop"
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
                {editingRoom ? "Xonani Tahrirlash" : "Yangi Xona Qo‘shish"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-500">
                  Xona nomi
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Masalan: Sapphire Royal Suite"
                  className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-500">
                  Rasm URL
                </label>
                <input
                  type="url"
                  required
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-500">
                  Narx ($ / kecha)
                </label>
                <input
                  type="number"
                  min={20}
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-500">
                  Toifa
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
                >
                  <option value="Presidential">Presidential</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Suite">Suite</option>
                  <option value="Business">Business</option>
                  <option value="Standard">Standard</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-500">
                  Filial
                </label>
                <select
                  value={form.branch}
                  onChange={(e) => setForm({ ...form, branch: e.target.value })}
                  className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
                >
                  {branches.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-500">
                  Tavsif
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Xona haqida qisqacha ma'lumot..."
                  className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-sm font-semibold"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm"
              >
                <Check className="w-4 h-4" />
                Saqlash
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
