"use client";

import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Settings, Save, Check, Store, Bell, Clock, DollarSign } from "lucide-react";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);

  // Form State
  const [restaurantName, setRestaurantName] = useState("Savora Restaurant & Bar");
  const [tagline, setTagline] = useState("Good Food. Great Moments.");
  const [phone, setPhone] = useState("(555) 010-0123");
  const [email, setEmail] = useState("concierge@savora.com");
  const [address, setAddress] = useState("123 Culinary Avenue, Foodville, FC 10101");
  const [weekdayHours, setWeekdayHours] = useState("12:00 PM – 10:00 PM");
  const [weekendHours, setWeekendHours] = useState("12:00 PM – 11:30 PM");
  const [taxRate, setTaxRate] = useState("8.25");
  const [freeDelThreshold, setFreeDelThreshold] = useState("40.00");
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [autoAcceptTickets, setAutoAcceptTickets] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primaryDark">Restaurant Settings</h1>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Configure storefront branding, tax rates, operating hours, and kitchen dispatch automation.
            </p>
          </div>

          {saved && (
            <div className="bg-green-50 border border-green-200 text-green-800 text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5">
              <Check size={14} /> Settings Saved Successfully
            </div>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* General Information */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-primaryDark flex items-center gap-2">
              <Store size={18} className="text-terracotta" /> Brand &amp; Location
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-mutedText mb-1">Restaurant Name</label>
                <input
                  type="text"
                  value={restaurantName}
                  onChange={(e) => setRestaurantName(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Support Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-mutedText mb-1">Physical Venue Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-primaryDark flex items-center gap-2">
              <Clock size={18} className="text-terracotta" /> Operating Schedule
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-mutedText mb-1">Weekday Hours (Mon - Thu)</label>
                <input
                  type="text"
                  value={weekdayHours}
                  onChange={(e) => setWeekdayHours(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Weekend Hours (Fri - Sun)</label>
                <input
                  type="text"
                  value={weekendHours}
                  onChange={(e) => setWeekendHours(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>
            </div>
          </div>

          {/* Taxes & Delivery Charges */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-primaryDark flex items-center gap-2">
              <DollarSign size={18} className="text-terracotta" /> Financial &amp; Checkout Rules
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-mutedText mb-1">Sales Tax Rate (%)</label>
                <input
                  type="number"
                  step="0.01"
                  value={taxRate}
                  onChange={(e) => setTaxRate(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Free Delivery Threshold ($ USD)</label>
                <input
                  type="number"
                  step="0.01"
                  value={freeDelThreshold}
                  onChange={(e) => setFreeDelThreshold(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>
            </div>
          </div>

          {/* Automation & Alerts */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-primaryDark flex items-center gap-2">
              <Bell size={18} className="text-terracotta" /> Kitchen Automation &amp; Sound
            </h3>

            <div className="space-y-3 text-xs">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={soundAlerts}
                  onChange={(e) => setSoundAlerts(e.target.checked)}
                  className="w-4 h-4 accent-terracotta rounded"
                />
                <div>
                  <p className="font-bold text-primaryDark">Enable Kitchen Chime Audio</p>
                  <p className="text-mutedText">Play audible ping sound whenever a new ticket arrives on KDS</p>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={autoAcceptTickets}
                  onChange={(e) => setAutoAcceptTickets(e.target.checked)}
                  className="w-4 h-4 accent-terracotta rounded"
                />
                <div>
                  <p className="font-bold text-primaryDark">Automatic Kitchen Ticket Acceptance</p>
                  <p className="text-mutedText">Automatically advance new incoming web orders from "Pending" to "Confirmed"</p>
                </div>
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-8 py-3.5 bg-primaryDark hover:bg-terracotta text-white rounded-full font-bold text-sm transition-all shadow-md flex items-center gap-2"
            >
              <Save size={16} /> Save Configuration
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
