import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Crown,
  LayoutDashboard,
  BedDouble,
  Building2,
  CalendarCheck2,
  Star,
  LogOut,
  ExternalLink,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { useToast } from "../context/ToastContext";

export default function AdminLayout({ activeTab, setActiveTab, children }) {
  const { theme, toggleTheme, logoutAdmin, bookings } = useHotel();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pendingCount = bookings.filter((b) => b.status === "Kutilmoqda").length;

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "rooms", label: "Xonalarni boshqarish", icon: BedDouble },
    { id: "branches", label: "Filiallar va Menejerlar", icon: Building2 },
    {
      id: "bookings",
      label: "Bronlar",
      icon: CalendarCheck2,
      badge: pendingCount,
    },
    { id: "reviews", label: "Fikrlar va Reytinglar", icon: Star },
  ];

  const handleLogout = () => {
    logoutAdmin();
    showToast("Admin paneldan chiqildi", "info");
  };

  const SidebarContent = () => (
    <div className="h-full flex flex-col justify-between p-5 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800/80">
      <div>
        {/* Logo */}
        <div className="flex items-center justify-between pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Crown className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
                Osiyo Hotel
              </h2>
              <p className="text-[10px] uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400 font-semibold">
                Admin Suite
              </p>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-zinc-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? "bg-gradient-to-r from-amber-500 to-yellow-500 text-zinc-950 shadow-lg shadow-amber-500/20"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      active
                        ? "bg-zinc-950 text-amber-400"
                        : "bg-amber-500/20 text-amber-500"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-500/10 to-yellow-500/5 border border-amber-500/20 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 text-zinc-950 font-bold flex items-center justify-center text-sm shadow">
            S
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">
              Super Admin
            </p>
            <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Telegram Bot Ulagan
            </p>
          </div>
        </div>

        <Link
          to="/"
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-amber-500/10 hover:text-amber-500 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Asosiy saytga o‘tish
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Chiqish
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 h-full">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 sm:px-8 border-b border-zinc-200 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-zinc-200 dark:border-zinc-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
              {menuItems.find((m) => m.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-amber-500"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Admin: salom
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
