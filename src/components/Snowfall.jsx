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

    const flakes = Array.from({ length: 85 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.8,
      speedY: 0.55 + Math.random() * 1.15,
      swayAmp: 0.3 + Math.random() * 0.7,
      swayPhase: Math.random() * Math.PI * 2,
      opacity: 0.35 + Math.random() * 0.55,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.speedY;
        f.swayPhase += 0.015;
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
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[60]"
      />

      {/* Bottom Snowbank + Full-Height Boy & Girl Shoveling Scene */}
      <div className="fixed bottom-0 inset-x-0 h-24 pointer-events-none z-[61]">
        {/* Soft Translucent Snow Mound */}
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-8 sm:h-10 drop-shadow-[0_-4px_14px_rgba(255,255,255,0.35)]"
        >
          <path
            d="M0,26 C240,8 480,38 720,22 C960,6 1200,34 1440,18 L1440,48 L0,48 Z"
            fill="rgba(248, 250, 252, 0.88)"
          />
          <path
            d="M0,36 C300,22 600,44 900,28 C1150,16 1320,34 1440,26 L1440,48 L0,48 Z"
            fill="rgba(224, 242, 254, 0.9)"
          />
        </svg>

        {/* Boy & Girl Shoveling Snow (Full height visible inside h-24) */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex items-end gap-6 sm:gap-10">
          {/* Bola */}
          <div className="relative">
            <div className="animate-snow-puff-left absolute -left-4 bottom-9 flex gap-1">
              <span className="w-2 h-2 rounded-full bg-white shadow" />
              <span className="w-1.5 h-1.5 rounded-full bg-sky-100" />
            </div>
            <svg width="64" height="76" viewBox="0 0 64 76" className="drop-shadow-lg overflow-visible">
              <rect x="23" y="52" width="6" height="16" rx="3" fill="#1e293b" />
              <rect x="34" y="52" width="6" height="16" rx="3" fill="#1e293b" />
              <ellipse cx="25" cy="69" rx="5" ry="3" fill="#0f172a" />
              <ellipse cx="38" cy="69" rx="5" ry="3" fill="#0f172a" />
              <rect x="19" y="30" width="25" height="24" rx="8" fill="#0284c7" />
              <rect x="21" y="28" width="21" height="5" rx="2.5" fill="#f59e0b" />
              <circle cx="31.5" cy="20" r="9.5" fill="#fde68a" />
              <circle cx="27" cy="22" r="2" fill="#fda4af" opacity="0.6" />
              <circle cx="36" cy="22" r="2" fill="#fda4af" opacity="0.6" />
              <path d="M21.5,18 C21.5,9 41.5,9 41.5,18 Z" fill="#0369a1" />
              <circle cx="31.5" cy="8.5" r="3" fill="#ffffff" />
              <circle cx="28.5" cy="19.5" r="1.2" fill="#1e293b" />
              <circle cx="34.5" cy="19.5" r="1.2" fill="#1e293b" />
              <path d="M29,23 Q31.5,25 34,23" stroke="#1e293b" strokeWidth="1.2" fill="none" />
              <g className="animate-shovel">
                <line x1="17" y1="38" x2="6" y2="64" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
                <path d="M1,62 L12,64 L10,71 L0,69 Z" fill="#f59e0b" />
              </g>
            </svg>
          </div>

          {/* Qiz */}
          <div className="relative">
            <div className="animate-snow-puff-right absolute -right-4 bottom-9 flex gap-1">
              <span className="w-2 h-2 rounded-full bg-white shadow" />
              <span className="w-1.5 h-1.5 rounded-full bg-sky-100" />
            </div>
            <svg width="64" height="76" viewBox="0 0 64 76" className="drop-shadow-lg overflow-visible">
              <rect x="23" y="52" width="6" height="16" rx="3" fill="#334155" />
              <rect x="34" y="52" width="6" height="16" rx="3" fill="#334155" />
              <ellipse cx="26" cy="69" rx="5" ry="3" fill="#881337" />
              <ellipse cx="38" cy="69" rx="5" ry="3" fill="#881337" />
              <path d="M20,30 L43,30 L46,54 L17,54 Z" fill="#e11d48" />
              <rect x="21" y="28" width="21" height="5" rx="2.5" fill="#fef08a" />
              <circle cx="31.5" cy="20" r="9.5" fill="#fde68a" />
              <circle cx="27" cy="22" r="2" fill="#fda4af" opacity="0.7" />
              <circle cx="36" cy="22" r="2" fill="#fda4af" opacity="0.7" />
              <path d="M21.5,18 C21.5,9 41.5,9 41.5,18 Z" fill="#be123c" />
              <circle cx="31.5" cy="8.5" r="3" fill="#ffffff" />
              <circle cx="28.5" cy="19.5" r="1.2" fill="#1e293b" />
              <circle cx="34.5" cy="19.5" r="1.2" fill="#1e293b" />
              <path d="M29,23 Q31.5,25 34,23" stroke="#1e293b" strokeWidth="1.2" fill="none" />
              <g className="animate-shovel">
                <line x1="47" y1="38" x2="57" y2="64" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
                <path d="M51,64 L62,62 L63,69 L53,71 Z" fill="#38bdf8" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
