"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import { useOrdersStore } from "@/store/ordersStore";
import { useReservationsStore } from "@/store/reservationsStore";
import { menuData } from "@/lib/menu-data";
import {
  DollarSign,
  ClipboardList,
  ChefHat,
  Users,
  TrendingUp,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  UtensilsCrossed,
  Store,
  Truck,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const orders = useOrdersStore((state) => state.orders);
  const advanceStatus = useOrdersStore((state) => state.advanceStatus);
  const reservations = useReservationsStore((state) => state.reservations);

  // Compute live metrics
  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const activeKitchenCount = orders.filter((o) =>
    ["pending", "confirmed", "preparing", "ready"].includes(o.status)
  ).length;

  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

  // Chart data: 7-day revenue trend
  const weeklySalesData = [
    { day: "Mon", revenue: 840, orders: 28 },
    { day: "Tue", revenue: 1120, orders: 36 },
    { day: "Wed", revenue: 980, orders: 31 },
    { day: "Thu", revenue: 1350, orders: 42 },
    { day: "Fri", revenue: 2450, orders: 74 },
    { day: "Sat", revenue: 3100, orders: 92 },
    { day: "Sun (Today)", revenue: totalRevenue > 0 ? Math.round(totalRevenue) : 1850, orders: orders.length },
  ];

  // Status Distribution
  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {
      pending: 0,
      preparing: 0,
      ready: 0,
      completed: 0,
    };
    orders.forEach((o) => {
      if (counts[o.status] !== undefined) counts[o.status]++;
      else if (o.status === "confirmed") counts.pending++;
      else if (o.status === "out_for_delivery") counts.ready++;
    });
    return [
      { name: "New", value: counts.pending || 1, color: "#C76B45" },
      { name: "In Kitchen", value: counts.preparing || 1, color: "#F59E0B" },
      { name: "Ready / En Route", value: counts.ready || 1, color: "#3B82F6" },
      { name: "Delivered", value: counts.completed || 2, color: "#10B981" },
    ];
  }, [orders]);

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-terracotta bg-terracotta/10 px-3 py-1 rounded-full">
                Savora HQ
              </span>
              <span className="text-xs font-medium text-mutedText flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live System Active
              </span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-primaryDark mt-2">
              Hospitality Operations Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Live multi-station tracking for dine-in tables, takeaway pickups, and home delivery orders.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/kitchen"
              className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-2 shadow-sm"
            >
              <ChefHat size={16} /> Open KDS Screen
            </Link>
            <Link
              href="/admin/orders"
              className="px-4 py-2.5 bg-primaryDark hover:bg-terracotta text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-2 shadow-sm"
            >
              <ClipboardList size={16} /> All Orders
            </Link>
          </div>
        </div>

        {/* 4 Primary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-mutedText uppercase tracking-wider">
                Shift Gross Revenue
              </span>
              <div className="p-2.5 bg-green-50 text-green-700 rounded-xl">
                <DollarSign size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold text-primaryDark mt-3">
              ${totalRevenue.toFixed(2)}
            </p>
            <p className="text-xs text-green-600 font-semibold mt-1 flex items-center gap-1">
              <TrendingUp size={12} /> +18.4% vs last Sunday
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-mutedText uppercase tracking-wider">
                Total Orders Placed
              </span>
              <div className="p-2.5 bg-terracotta/10 text-terracotta rounded-xl">
                <ClipboardList size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold text-primaryDark mt-3">{orders.length}</p>
            <p className="text-xs text-mutedText mt-1">
              {orders.filter((o) => o.orderType === "delivery").length} delivery •{" "}
              {orders.filter((o) => o.orderType === "pickup").length} pickup
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-mutedText uppercase tracking-wider">
                Active in Kitchen
              </span>
              <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
                <ChefHat size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold text-primaryDark mt-3">
              {activeKitchenCount}
            </p>
            <p className="text-xs text-amber-700 font-medium mt-1">
              Tickets currently being prepped
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-mutedText uppercase tracking-wider">
                Reservations Today
              </span>
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <Users size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold text-primaryDark mt-3">
              {reservations.length}
            </p>
            <p className="text-xs text-blue-700 font-medium mt-1">
              Tables booked for this evening
            </p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Trend Area Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-serif font-bold text-lg text-primaryDark">
                  Weekly Revenue Trajectory
                </h3>
                <p className="text-xs text-mutedText">Daily sales performance over the past 7 days</p>
              </div>
              <span className="text-xs font-bold text-terracotta bg-warmCream px-3 py-1 rounded-full border border-[#E9E2D9]">
                USD ($)
              </span>
            </div>

            <div className="h-64 w-full">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklySalesData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#C76B45" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#C76B45" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="#77716B" fontSize={12} tickLine={false} />
                    <YAxis stroke="#77716B" fontSize={12} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#171717",
                        borderRadius: "12px",
                        border: "none",
                        color: "#fff",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#C76B45"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorRev)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Orders by Status Donut Chart */}
          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-serif font-bold text-lg text-primaryDark">
                Order Flow Status
              </h3>
              <p className="text-xs text-mutedText mb-4">Live queue health</p>

              <div className="h-48 w-full flex items-center justify-center">
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusCounts}
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {statusCounts.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#171717",
                          borderRadius: "8px",
                          border: "none",
                          color: "#fff",
                          fontSize: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-4 border-t border-gray-100">
              {statusCounts.map((s) => (
                <div key={s.name} className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  <span className="text-mutedText truncate">{s.name}:</span>
                  <span className="font-bold text-primaryDark">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders List Table */}
        <div className="bg-white rounded-3xl border border-[#E9E2D9] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="font-serif font-bold text-lg text-primaryDark">Recent Orders</h3>
              <p className="text-xs text-mutedText">Latest customer tickets requiring fulfillment</p>
            </div>
            <Link
              href="/admin/orders"
              className="text-xs font-bold text-terracotta hover:text-primaryDark flex items-center gap-1"
            >
              <span>Manage all orders</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-warmCream/60 border-b border-gray-100 text-mutedText uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-4">Reference</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.reference} className="hover:bg-warmCream/20 transition-colors">
                    <td className="p-4 font-mono font-bold text-primaryDark">
                      <Link
                        href={`/order-tracking?ref=${order.reference}`}
                        className="hover:text-terracotta underline"
                      >
                        {order.reference}
                      </Link>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-primaryDark">{order.customerName}</p>
                      <p className="text-[11px] text-mutedText">{order.customerPhone}</p>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 font-medium capitalize text-secondaryDark">
                        {order.orderType === "delivery" ? <Truck size={13} /> : <Store size={13} />}
                        {order.orderType}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-secondaryDark">
                        {order.items.reduce((acc, i) => acc + i.quantity, 0)} dishes
                      </span>
                    </td>
                    <td className="p-4 font-bold text-primaryDark">
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full font-bold uppercase text-[10px] tracking-wider bg-primaryDark text-white">
                        {order.status.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => advanceStatus(order.reference)}
                        className="px-3 py-1.5 rounded-lg bg-warmCream border border-[#E9E2D9] hover:border-terracotta text-secondaryDark hover:text-terracotta font-semibold text-[11px] transition-colors"
                      >
                        Advance Status &rarr;
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
