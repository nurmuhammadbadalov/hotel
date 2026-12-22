import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Crown, Lock, User, ArrowLeft, ShieldCheck } from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";

export default function AdminLogin() {
  const { loginAdmin } = useHotel();
  const { showToast } = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = loginAdmin(username, password);
    if (ok) {
      showToast("Osiyo Hotel Admin Panelga xush kelibsiz! 👑", "success");
    } else {
      showToast("Login yoki parol noto‘g‘ri!", "error");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-yellow-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md rounded-3xl bg-zinc-900/90 border border-amber-500/30 p-8 shadow-2xl backdrop-blur-xl animate-modal-pop">
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-500/30 mb-4">
            <Crown className="w-7 h-7 text-zinc-950" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white">
            Osiyo Hotel Admin
          </h1>
          <p className="text-xs text-zinc-400 mt-1.5">
            Boshqaruv paneliga kirish uchun ma'lumotlarni kiriting
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">
              Login
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-amber-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Login kiriting"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-800/80 border border-zinc-700 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">
              Parol
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-amber-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-800/80 border border-zinc-700 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all mt-2"
          >
            <ShieldCheck className="w-4 h-4" />
            Kirish
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Saytga qaytish
          </Link>
          <span>Osiyo Hotel VIP System</span>
        </div>
      </div>
    </div>
  );
}
