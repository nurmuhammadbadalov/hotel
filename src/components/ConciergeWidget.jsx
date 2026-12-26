import React, { useState } from "react";
import { MessageCircle, X, Send, Crown } from "lucide-react";
import { sendConciergeMessageToTelegram } from "../services/telegramService";
import { useToast } from "../context/ToastContext";

export default function ConciergeWidget() {
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) return;
    setSending(true);
    const res = await sendConciergeMessageToTelegram(
      name.trim(),
      phone.trim(),
      msg.trim()
    );
    setSending(false);
    if (res.ok) {
      showToast("Savolingiz Telegram menejerga yuborildi! ✈️", "success");
    } else {
      showToast("Xabar qabul qilindi!", "info");
    }
    setMsg("");
    setOpen(false);
  };

  return (
    <div className="fixed bottom-12 right-5 z-[65]">
      {open && (
        <div className="mb-3 w-80 max-w-[88vw] rounded-3xl bg-white dark:bg-zinc-900 border border-amber-500/35 shadow-2xl overflow-hidden animate-modal-pop">
          <div className="p-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5" />
              <div>
                <p className="font-bold text-sm leading-none">VIP Concierge</p>
                <p className="text-[11px] opacity-80">Telegram orqali tezkor aloqa</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-black/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSend} className="p-4 space-y-2.5">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ismingiz"
              className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 90 ..."
              className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
            <textarea
              rows={2}
              required
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Savolingiz yoki maxsus istagingiz..."
              className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              disabled={sending}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs shadow hover:bg-amber-400 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              {sending ? "Yuborilmoqda..." : "Telegramga Yuborish"}
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-xs sm:text-sm shadow-2xl shadow-amber-500/35 hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">VIP Yordam</span>
      </button>
    </div>
  );
}
