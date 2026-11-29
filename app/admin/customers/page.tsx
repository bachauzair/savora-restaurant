"use client";

import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Users, Search, Mail, Phone, ShoppingBag, DollarSign } from "lucide-react";

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");

  const customers = [
    {
      id: "c-1",
      name: "Elena Rostova",
      email: "elena@example.com",
      phone: "(555) 234-5678",
      ordersCount: 8,
      totalSpend: 348.50,
      favoriteDish: "Classic Cheeseburger",
      lastOrder: "Today",
    },
    {
      id: "c-2",
      name: "Marcus Vance",
      email: "marcus.v@example.com",
      phone: "(555) 876-5432",
      ordersCount: 4,
      totalSpend: 164.20,
      favoriteDish: "Margherita Pizza",
      lastOrder: "Today",
    },
    {
      id: "c-3",
      name: "Sophia Chen",
      email: "sophia.c@example.com",
      phone: "(555) 345-9871",
      ordersCount: 12,
      totalSpend: 580.00,
      favoriteDish: "Pan-Seared Atlantic Salmon",
      lastOrder: "Yesterday",
    },
    {
      id: "c-4",
      name: "Julian Sterling",
      email: "julian.sterling@example.com",
      phone: "(555) 349-1102",
      ordersCount: 6,
      totalSpend: 295.00,
      favoriteDish: "Truffle & Wild Mushroom Fettuccine",
      lastOrder: "3 days ago",
    },
    {
      id: "c-5",
      name: "Camila Rodriguez",
      email: "camila.r@example.com",
      phone: "(555) 782-9901",
      ordersCount: 5,
      totalSpend: 210.80,
      favoriteDish: "Caprese di Bufala",
      lastOrder: "5 days ago",
    },
  ];

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primaryDark">Customer Directory</h1>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              View customer profiles, dining history, lifetime value, and contact records.
            </p>
          </div>
          <span className="text-xs font-bold text-mutedText bg-white px-3 py-1.5 rounded-xl border border-[#E9E2D9]">
            {customers.length} Registered Diners
          </span>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-3xl border border-[#E9E2D9] shadow-sm max-w-md">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mutedText" />
            <input
              type="text"
              placeholder="Search customer name, email, phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-warmCream/60 rounded-full text-xs outline-none border border-transparent focus:border-terracotta"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl border border-[#E9E2D9] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-warmCream/60 border-b border-gray-100 text-mutedText uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Total Orders</th>
                  <th className="p-4">Lifetime Spend</th>
                  <th className="p-4">Favorite Dish</th>
                  <th className="p-4">Last Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-warmCream/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primaryDark text-white flex items-center justify-center font-bold text-xs">
                          {c.name.charAt(0)}
                        </div>
                        <span className="font-bold text-primaryDark">{c.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-mutedText">{c.email}</td>
                    <td className="p-4 text-mutedText">{c.phone}</td>
                    <td className="p-4 font-semibold text-secondaryDark">{c.ordersCount} orders</td>
                    <td className="p-4 font-bold text-terracotta">${c.totalSpend.toFixed(2)}</td>
                    <td className="p-4 text-secondaryDark">{c.favoriteDish}</td>
                    <td className="p-4 text-mutedText">{c.lastOrder}</td>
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
