import React, { useMemo } from "react";
import { useHotel } from "../context/HotelContext";

export default function Snowfall() {
  const { snowMode } = useHotel();

  const flakes = useMemo(
    () =>
      Array.from({ length: 36 }).map((_, i) => ({
        id: i,
        left: `${(i * 2.8 + (i % 5) * 3) % 100}%`,
        size: 10 + (i % 4) * 5,
        duration: 7 + (i % 6) * 2.2,
        delay: -(i % 7) * 1.8,
        opacity: 0.35 + (i % 4) * 0.15,
      })),
    []
  );

  if (!snowMode) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake text-sky-200 dark:text-white select-none drop-shadow-[0_0_6px_rgba(255,255,255,0.75)]"
          style={{
            left: f.left,
            fontSize: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            opacity: f.opacity,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
