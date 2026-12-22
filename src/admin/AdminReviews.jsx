import React from "react";
import { Star, Trash2 } from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";

export default function AdminReviews() {
  const { reviews, deleteReview } = useHotel();
  const { showToast } = useToast();

  const handleDelete = (rev) => {
    deleteReview(rev.id);
    showToast("Sharh o‘chirildi", "info");
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
          Mijozlar Fikrlari va Reytinglari ({reviews.length})
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Saytda qoldirilgan barcha yulduzchalar va sharhlar
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-zinc-300 dark:text-zinc-700"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => handleDelete(rev)}
                  className="p-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors"
                  title="O‘chirish"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 italic">
                “{rev.comment}”
              </p>
            </div>

            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-zinc-900 dark:text-white">
                  {rev.author}
                </p>
                <p className="text-amber-500">{rev.roomName}</p>
              </div>
              <span className="text-zinc-400">{rev.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
