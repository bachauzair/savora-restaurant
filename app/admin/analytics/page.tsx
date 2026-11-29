"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, Clock, DollarSign, ShoppingBag, Award } from "lucide-react";

export default function AdminAnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const hourlyRushData = [
    { hour: "11 AM", orders: 12 },
    { hour: "12 PM", orders: 48 },
    { hour: "1 PM", orders: 62 },
    { hour: "2 PM", orders: 25 },
    { hour: "3 PM", orders: 14 },
    { hour: "4 PM", orders: 18 },
    { hour: "5 PM", orders: 35 },
    { hour: "6 PM", orders: 78 },
    { hour: "7 PM", orders: 94 },
    { hour: "8 PM", orders: 86 },
    { hour: "9 PM", orders: 42 },
    { hour: "10 PM", orders: 19 },
  ];

  const categoryRevenueData = [
    { category: "Pizza", revenue: 4250 },
    { category: "Burgers", revenue: 3890 },
    { category: "Pasta", revenue: 3410 },
    { category: "Main Courses", revenue: 2950 },
    { category: "Starters", revenue: 1480 },
    { category: "Desserts", revenue: 1120 },
    { category: "Drinks", revenue: 860 },
  ];

  const channelSplit = [
    { name: "Home Delivery", value: 58, color: "#C76B45" },
    { name: "Pickup / Takeaway", value: 27, color: "#262626" },
    { name: "Dine-In Tables", value: 15, color: "#77716B" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primaryDark">Business Reports &amp; Analytics</h1>
          <p className="text-xs sm:text-sm text-mutedText mt-1">
            Real-time sales velocity, peak kitchen rush hours, and category profitability.
          </p>
        </div>

        {/* 4 Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <span className="text-xs font-bold text-mutedText uppercase tracking-wider">
              Weekly Revenue
            </span>
            <p className="text-3xl font-bold text-primaryDark mt-2">$17,960.00</p>
            <p className="text-xs text-green-600 font-semibold mt-1 flex items-center gap-1">
              <TrendingUp size={12} /> +14.2% vs previous week
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <span className="text-xs font-bold text-mutedText uppercase tracking-wider">
              Avg Ticket Size
            </span>
            <p className="text-3xl font-bold text-primaryDark mt-2">$42.85</p>
            <p className="text-xs text-mutedText mt-1">Across all ordering channels</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <span className="text-xs font-bold text-mutedText uppercase tracking-wider">
              Avg Kitchen Prep Time
            </span>
            <p className="text-3xl font-bold text-amber-600 mt-2">16.4 mins</p>
            <p className="text-xs text-green-600 font-semibold mt-1">
              3.2 mins faster than target
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <span className="text-xs font-bold text-mutedText uppercase tracking-wider">
              Best-Selling Item
            </span>
            <p className="text-xl font-bold text-primaryDark mt-2 truncate">Truffle Fettuccine</p>
            <p className="text-xs text-mutedText mt-1">310 orders this month</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Peak Hours Hourly Chart */}
          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-serif font-bold text-lg text-primaryDark">
                  Peak Ordering Hours
                </h3>
                <p className="text-xs text-mutedText">Order volume throughout the day (Lunch &amp; Dinner rushes)</p>
              </div>
              <span className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                <Clock size={16} />
              </span>
            </div>

            <div className="h-64 w-full">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlyRushData}>
                    <XAxis dataKey="hour" stroke="#77716B" fontSize={11} tickLine={false} />
                    <YAxis stroke="#77716B" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#171717",
                        borderRadius: "10px",
                        border: "none",
                        color: "#fff",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="orders" fill="#C76B45" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Revenue by Category Chart */}
          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-serif font-bold text-lg text-primaryDark">
                  Revenue by Food Category
                </h3>
                <p className="text-xs text-mutedText">Gross sales across menu sections</p>
              </div>
              <span className="p-2 bg-green-50 text-green-700 rounded-xl">
                <DollarSign size={16} />
              </span>
            </div>

            <div className="h-64 w-full">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={categoryRevenueData}>
                    <XAxis type="number" stroke="#77716B" fontSize={11} tickLine={false} />
                    <YAxis dataKey="category" type="category" stroke="#77716B" fontSize={11} tickLine={false} width={80} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#171717",
                        borderRadius: "10px",
                        border: "none",
                        color: "#fff",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="revenue" fill="#171717" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        {/* Order Channel Split */}
        <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
          <h3 className="font-serif font-bold text-lg text-primaryDark mb-4">
            Order Fulfillment Channel Distribution
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {channelSplit.map((ch) => (
              <div
                key={ch.name}
                className="p-5 rounded-2xl bg-warmCream/50 border border-[#E9E2D9] flex items-center justify-between"
              >
                <div>
                  <span className="text-xs text-mutedText font-medium">{ch.name}</span>
                  <p className="text-2xl font-bold text-primaryDark mt-1">{ch.value}%</p>
                </div>
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: ch.color }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
