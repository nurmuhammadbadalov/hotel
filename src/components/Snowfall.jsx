import React, { useEffect, useRef } from "react";
import { useHotel } from "../context/HotelContext";

export default function Snowfall() {
  const { snowMode } = useHotel();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!snowMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const flakes = Array.from({ length: 95 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 3.5,
      speedY: 0.7 + Math.random() * 1.4,
      swayAmp: 0.4 + Math.random() * 0.9,
      swayPhase: Math.random() * Math.PI * 2,
      opacity: 0.35 + Math.random() * 0.6,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.speedY;
        f.swayPhase += 0.018;
        f.x += Math.sin(f.swayPhase) * f.swayAmp;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.8);
        grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
        grad.addColorStop(1, "rgba(224, 242, 254, 0)");
        ctx.fillStyle = grad;
        ctx.arc(f.x, f.y, f.r * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [snowMode]);

  if (!snowMode) return null;

  return (
    <>
      {/* Silky Canvas Snowfall */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[60]"
      />

      {/* Bottom Snowbank + Boy & Girl Shoveling Snow */}
      <div className="fixed bottom-0 inset-x-0 pointer-events-none z-[61] overflow-visible">
        {/* Soft Wavy Snow Bank */}
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 block drop-shadow-[0_-4px_12px_rgba(255,255,255,0.45)]"
        >
          <path
            d="M0,42 C180,18 360,55 540,36 C720,16 900,52 1080,34 C1260,16 1350,42 1440,30 L1440,70 L0,70 Z"
            fill="rgba(248, 250, 252, 0.92)"
          />
          <path
            d="M0,54 C240,36 480,64 720,46 C960,28 1200,58 1440,42 L1440,70 L0,70 Z"
            fill="rgba(224, 242, 254, 0.85)"
          />
        </svg>

        {/* Boy & Girl Cleaning Snow Scene (Centered Bottom) */}
        <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex items-end gap-4 sm:gap-7">
          {/* Bola (Boy with Blue Jacket & Shovel) */}
          <div className="relative flex items-end">
            {/* Snow Puff */}
            <div className="animate-snow-puff-left absolute -left-5 bottom-8 flex gap-1">
              <span className="w-2 h-2 rounded-full bg-white shadow" />
              <span className="w-1.5 h-1.5 rounded-full bg-sky-100" />
            </div>
            <svg width="58" height="68" viewBox="0 0 64 74" className="drop-shadow-md">
              {/* Legs */}
              <rect x="22" y="50" width="6" height="16" rx="3" fill="#1e293b" />
              <rect x="34" y="50" width="6" height="16" rx="3" fill="#1e293b" />
              {/* Boots */}
              <ellipse cx="24" cy="67" rx="5" ry="3" fill="#0f172a" />
              <ellipse cx="38" cy="67" rx="5" ry="3" fill="#0f172a" />
              {/* Winter Coat */}
              <rect x="18" y="28" width="26" height="25" rx="8" fill="#0284c7" />
              {/* Scarf */}
              <rect x="20" y="26" width="22" height="5" rx="2.5" fill="#f59e0b" />
              {/* Head */}
              <circle cx="31" cy="18" r="9.5" fill="#fde68a" />
              {/* Winter Beanie */}
              <path d="M21,16 C21,8 41,8 41,16 Z" fill="#0369a1" />
              <circle cx="31" cy="7" r="3" fill="#ffffff" />
              {/* Eyes & Smile */}
              <circle cx="28" cy="18" r="1.2" fill="#1e293b" />
              <circle cx="34" cy="18" r="1.2" fill="#1e293b" />
              <path d="M28.5,21.5 Q31,23.5 33.5,21.5" stroke="#1e293b" strokeWidth="1.2" fill="none" />
              {/* Animated Shovel */}
              <g className="animate-shovel">
                <line x1="16" y1="36" x2="6" y2="62" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
                <path d="M1,60 L12,62 L10,69 L0,67 Z" fill="#f59e0b" />
              </g>
            </svg>
          </div>

          {/* Qiz (Girl with Pink/Rose Coat & Shovel) */}
          <div className="relative flex items-end">
            {/* Snow Puff */}
            <div className="animate-snow-puff-right absolute -right-5 bottom-8 flex gap-1">
              <span className="w-2 h-2 rounded-full bg-white shadow" />
              <span className="w-1.5 h-1.5 rounded-full bg-sky-100" />
            </div>
            <svg width="58" height="68" viewBox="0 0 64 74" className="drop-shadow-md">
              {/* Legs */}
              <rect x="23" y="50" width="6" height="16" rx="3" fill="#334155" />
              <rect x="34" y="50" width="6" height="16" rx="3" fill="#334155" />
              {/* Boots */}
              <ellipse cx="26" cy="67" rx="5" ry="3" fill="#881337" />
              <ellipse cx="38" cy="67" rx="5" ry="3" fill="#881337" />
              {/* Winter Coat */}
              <path d="M20,28 L43,28 L46,53 L17,53 Z" fill="#e11d48" />
              {/* Scarf */}
              <rect x="21" y="26" width="21" height="5" rx="2.5" fill="#fef08a" />
              {/* Head */}
              <circle cx="31.5" cy="18" r="9.5" fill="#fde68a" />
              {/* Winter Hat */}
              <path d="M21.5,16 C21.5,8 41.5,8 41.5,16 Z" fill="#be123c" />
              <circle cx="31.5" cy="7" r="3" fill="#ffffff" />
              {/* Eyes & Smile */}
              <circle cx="28.5" cy="18" r="1.2" fill="#1e293b" />
              <circle cx="34.5" cy="18" r="1.2" fill="#1e293b" />
              <path d="M29,21.5 Q31.5,23.5 34,21.5" stroke="#1e293b" strokeWidth="1.2" fill="none" />
              {/* Animated Shovel */}
              <g className="animate-shovel">
                <line x1="47" y1="36" x2="57" y2="62" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
                <path d="M51,62 L62,60 L63,67 L53,69 Z" fill="#38bdf8" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
