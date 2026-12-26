import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "Check-in va Check-out vaqtlari qanday?",
    a: "Standart kirish (Check-in) vaqti soat 14:00 dan, chiqish (Check-out) esa 12:00 gacha. VIP mehmonlar uchun bepul erta kirish va kech chiqish imkoniyati mavjud.",
  },
  {
    q: "Bron qilganimdan keyin qanday tasdiqlanadi?",
    a: "Saytda ism, telefon va kunlar sonini kiritib yuborganingiz zahoti buyurtma Telegram botimizga tushadi va menejerimiz 5 daqiqa ichida siz bilan bog‘lanadi.",
  },
  {
    q: "Nonushta va SPA xizmatlari narx ichidami?",
    a: "Ha! Barcha xonalarimizda shved stoli ko‘rinishidagi boy nonushta, tezkor Wi-Fi va yopiq isitiladigan hovuzdan foydalanish bepul kiritilgan.",
  },
  {
    q: "OSIYO20 promo-kodidan qanday foydalaniladi?",
    a: "Bron qilish vaqtida yoki menejerimiz siz bilan bog‘langanda OSIYO20 kodini aytsangiz, umumiy summadan 20% chegirma taqdim etiladi.",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-20 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            <HelpCircle className="w-3.5 h-3.5" /> FAQ
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white mt-2">
            Ko‘p Beriladigan Savollar
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-sm sm:text-base text-zinc-900 dark:text-white hover:text-amber-500 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-zinc-800/80 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
