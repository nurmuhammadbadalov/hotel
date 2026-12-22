import React, { useState } from "react";
import { MessageSquareQuote, Star, Send } from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";

export default function ReviewsSection() {
  const { reviews, rooms, addReview, t } = useHotel();
  const { showToast } = useToast();

  const [author, setAuthor] = useState("");
  const [roomName, setRoomName] = useState(rooms[0]?.name || "Royal Osiyo Presidential Suite");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    addReview({ author: author.trim(), roomName, rating, comment: comment.trim() });
    showToast("Fikringiz uchun rahmat! Sharh qo‘shildi ⭐", "success");
    setAuthor("");
    setComment("");
    setRating(5);
  };

  return (
    <section
      id="reviews"
      className="py-20 bg-white dark:bg-zinc-900/50 border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            <MessageSquareQuote className="w-3.5 h-3.5" /> Testimonials
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white mt-2">
            {t.reviews.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2">
            {t.reviews.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Reviews List */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-3">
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
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed italic">
                    “{rev.comment}”
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-zinc-900 dark:text-white">
                      {rev.author}
                    </p>
                    <p className="text-xs text-amber-600 dark:text-amber-400">
                      {rev.roomName}
                    </p>
                  </div>
                  <span className="text-[11px] text-zinc-400">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Add Review Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-amber-500/25 shadow-xl space-y-4"
          >
            <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
              {t.reviews.addTitle}
            </h3>

            <div>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={t.reviews.yourName}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <select
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
              >
                {rooms.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1.5 rounded-lg hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating
                        ? "text-amber-400 fill-amber-400"
                        : "text-zinc-300 dark:text-zinc-700"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.reviews.comment}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all"
            >
              <Send className="w-4 h-4" />
              {t.reviews.submitReview}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
