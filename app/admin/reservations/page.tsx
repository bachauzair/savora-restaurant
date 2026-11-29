"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { useReservationsStore } from "@/store/reservationsStore";
import { ReservationStatus } from "@/types";
import {
  Calendar,
  Users,
  Search,
  CheckCircle2,
  Clock,
  Wine,
  XCircle,
  Plus,
  Filter,
} from "lucide-react";

export default function AdminReservationsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { reservations, updateStatus } = useReservationsStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const todayStr = mounted ? new Date().toISOString().split("T")[0] : "2026-11-06";

  const filtered = reservations.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.phone.includes(searchQuery);
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primaryDark">Table Reservations</h1>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Manage dining room bookings, guest requests, and table seatings.
            </p>
          </div>
          <span className="text-xs font-bold text-mutedText bg-white px-3 py-1.5 rounded-xl border border-[#E9E2D9]">
            {reservations.length} Total Bookings
          </span>
        </div>

        {/* Filter bar */}
        <div className="bg-white p-4 rounded-3xl border border-[#E9E2D9] shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mutedText" />
            <input
              type="text"
              placeholder="Search guest name, code, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-warmCream/60 rounded-full text-xs outline-none border border-transparent focus:border-terracotta"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-mutedText">
            <Filter size={14} />
            <span>Filter Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-warmCream/60 border border-[#E9E2D9] rounded-xl px-3 py-1.5 text-xs font-semibold text-primaryDark outline-none focus:border-terracotta"
            >
              <option value="all">All Bookings</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="seated">Seated at Table</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Reservations Table */}
        <div className="bg-white rounded-3xl border border-[#E9E2D9] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-warmCream/60 border-b border-gray-100 text-mutedText uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-4">Reference</th>
                  <th className="p-4">Guest</th>
                  <th className="p-4">Date &amp; Time</th>
                  <th className="p-4">Guests</th>
                  <th className="p-4">Seating Area</th>
                  <th className="p-4">Occasion / Notes</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-10 text-center text-mutedText">
                      No reservations match your filter.
                    </td>
                  </tr>
                ) : (
                  filtered.map((res) => (
                    <tr key={res.id} className="hover:bg-warmCream/20 transition-colors">
                      <td className="p-4 font-mono font-bold text-primaryDark">
                        {res.reference}
                      </td>
                      <td className="p-4">
                        <p className="font-semibold text-primaryDark">{res.name}</p>
                        <p className="text-[11px] text-mutedText">{res.phone}</p>
                      </td>
                      <td className="p-4">
                        <span className="font-bold text-primaryDark block">{res.date}</span>
                        <span className="text-[11px] text-mutedText">{res.time}</span>
                      </td>
                      <td className="p-4 font-bold text-secondaryDark">
                        {res.guests} Guests
                      </td>
                      <td className="p-4 capitalize">
                        <span className="px-2.5 py-1 rounded-lg bg-warmCream text-secondaryDark font-medium border border-[#E9E2D9]">
                          {res.seatingArea.replace("_", " ")}
                        </span>
                      </td>
                      <td className="p-4 max-w-xs">
                        {res.occasion && (
                          <span className="font-semibold text-primaryDark block">{res.occasion}</span>
                        )}
                        {res.specialRequests && (
                          <span className="text-[11px] text-terracotta italic truncate block">
                            "{res.specialRequests}"
                          </span>
                        )}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full font-bold uppercase text-[10px] tracking-wider ${
                            res.status === "confirmed"
                              ? "bg-blue-100 text-blue-800"
                              : res.status === "seated"
                              ? "bg-amber-100 text-amber-800"
                              : res.status === "completed"
                              ? "bg-green-100 text-green-800"
                              : res.status === "cancelled"
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {res.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <select
                          value={res.status}
                          onChange={(e) => updateStatus(res.id, e.target.value as ReservationStatus)}
                          className="text-xs font-semibold border border-gray-300 rounded-lg px-2 py-1 bg-white outline-none focus:border-terracotta cursor-pointer"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirm</option>
                          <option value="seated">Seat Table</option>
                          <option value="completed">Complete</option>
                          <option value="cancelled">Cancel</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
