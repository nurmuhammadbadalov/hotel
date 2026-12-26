import React, { useMemo } from "react";
import {
  CalendarCheck2,
  DollarSign,
  BedDouble,
  Users,
  TrendingUp,
  Crown,
  Clock,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useHotel } from "../context/HotelContext";

export default function AdminDashboard() {
  const { bookings, rooms } = useHotel();

  const stats = useMemo(() => {
    const totalBookings = bookings.length;
    const totalRevenue = bookings
      .filter((b) => b.status !== "Bekor qilingan")
      .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);
    const availableRooms = rooms.filter((r) => r.available !== false).length;
    const uniqueCustomers = new Set(
      bookings.map((b) => b.customerName.toLowerCase())
    ).size;

    return { totalBookings, totalRevenue, availableRooms, uniqueCustomers };
  }, [bookings, rooms]);

  const revenueChartData = useMemo(() => {
    return [
      { day: "Dush", revenue: 640, bookings: 2 },
      { day: "Sesh", revenue: 920, bookings: 3 },
      { day: "Chor", revenue: 780, bookings: 2 },
      { day: "Pay", revenue: 1350, bookings: 4 },
      { day: "Jum", revenue: 1620, bookings: 5 },
      { day: "Shan", revenue: 2100, bookings: 6 },
      {
        day: "Bugun",
        revenue: Math.max(850, stats.totalRevenue),
        bookings: stats.totalBookings,
      },
    ];
  }, [stats]);

  const categoryChartData = useMemo(() => {
    const map = {};
    rooms.forEach((r) => {
      map[r.category] = (map[r.category] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [rooms]);

  const statusPieData = useMemo(() => {
    const counts = {
      Tasdiqlangan: 0,
      Kutilmoqda: 0,
      "Bekor qilingan": 0,
    };
    bookings.forEach((b) => {
      counts[b.status] = (counts[b.status] || 0) + 1;
    });
    return [
      { name: "Tasdiqlangan", value: counts["Tasdiqlangan"] || 0 },
      { name: "Kutilmoqda", value: counts["Kutilmoqda"] || 0 },
      { name: "Bekor qilingan", value: counts["Bekor qilingan"] || 0 },
    ];
  }, [bookings]);

  const cards = [
    {
      title: "Umumiy Bronlar",
      value: stats.totalBookings,
      icon: CalendarCheck2,
      sub: "Jonli tizim",
      color: "from-amber-400 to-yellow-600",
    },
    {
      title: "Jami Daromad",
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      sub: "Tasdiqlangan & kutilayotgan",
      color: "from-emerald-400 to-teal-600",
    },
    {
      title: "Bo‘sh Xonalar",
      value: stats.availableRooms,
      icon: BedDouble,
      sub: `Jami ${rooms.length} ta xonadan`,
      color: "from-sky-400 to-blue-600",
    },
    {
      title: "Faol Mijozlar",
      value: stats.uniqueCustomers,
      icon: Users,
      sub: "Doimiy & yangi mehmonlar",
      color: "from-purple-400 to-fuchsia-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Luxury Welcome Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-amber-950/60 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-400">
            <Crown className="w-3.5 h-3.5" /> Osiyo Hotel Analytics
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
            Xush kelibsiz, Boshqaruv Markazi
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Barcha bronlar, daromadlar va xonalar holati real vaqt rejimida yangilanadi.
          </p>
        </div>
        <div className="px-4 py-2.5 rounded-2xl bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold self-start sm:self-auto">
          ✈️ Telegram Bot: Faol
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-amber-500/50 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {card.title}
                </p>
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-lg`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-bold text-zinc-900 dark:text-white mt-3">
                {card.value}
              </p>
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> {card.sub}
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Area Chart */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
                Haftalik Daromad Dinamikasi
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                AQSH dollarida ($) kunlik tushum
              </p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueChartData}>
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.25} />
                <XAxis dataKey="day" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    borderColor: "#f59e0b",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#goldGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Pie Chart */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
              Bronlar Holati
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Joriy buyurtmalar taqsimoti
            </p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {statusPieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.name === "Tasdiqlangan"
                          ? "#10b981"
                          : entry.name === "Kutilmoqda"
                          ? "#f59e0b"
                          : "#f43f5e"
                      }
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    borderColor: "#f59e0b",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {statusPieData.map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between text-xs font-medium"
              >
                <span className="text-zinc-600 dark:text-zinc-400">{s.name}</span>
                <span className="font-bold text-zinc-900 dark:text-white">
                  {s.value} ta
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2: Room Categories BarChart + Recent Bookings Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white mb-1">
            Xonalar Toifalari
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-5">
            Har bir toifadagi xonalar soni
          </p>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.2} />
                <XAxis dataKey="name" stroke="#71717a" fontSize={11} />
                <YAxis stroke="#71717a" fontSize={11} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    borderColor: "#f59e0b",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="count" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white mb-1">
            So‘nggi Kelib Tushgan Bronlar
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
            Eng oxirgi 4 ta mijoz buyurtmasi
          </p>
          <div className="space-y-3">
            {bookings.slice(0, 4).map((b) => (
              <div
                key={b.id}
                className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                    {b.customerName}{" "}
                    <span className="text-xs font-normal text-amber-500">
                      • {b.roomName}
                    </span>
                  </p>
                  <p className="text-xs text-zinc-500 flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3 h-3" /> {b.createdAt} • {b.days} kun
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-amber-500">${b.totalPrice}</p>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      b.status === "Tasdiqlangan"
                        ? "bg-emerald-500/15 text-emerald-500"
                        : b.status === "Bekor qilingan"
                        ? "bg-rose-500/15 text-rose-500"
                        : "bg-amber-500/15 text-amber-500"
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
