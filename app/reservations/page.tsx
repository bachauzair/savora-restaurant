"use client";

import { useState, useEffect } from "react";
import { useReservationsStore } from "@/store/reservationsStore";
import { useAuthStore } from "@/store/authStore";
import { TableReservation } from "@/types";
import {
  Calendar,
  Clock,
  Users,
  UtensilsCrossed,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  MapPin,
  Phone,
  AlertCircle,
  Wine,
} from "lucide-react";
import Link from "next/link";

export default function ReservationsPage() {
  const [mounted, setMounted] = useState(false);
  const user = useAuthStore((state) => state.user);
  const createReservation = useReservationsStore((state) => state.createReservation);

  const todayStr = mounted ? new Date().toISOString().split("T")[0] : "2026-11-06";

  const [date, setDate] = useState("2026-11-06");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [seatingArea, setSeatingArea] = useState<"main" | "patio" | "booth" | "chef_table">("main");
  const [occasion, setOccasion] = useState("Casual Dining");
  const [name, setName] = useState("Elena Rostova");
  const [email, setEmail] = useState("elena@example.com");
  const [phone, setPhone] = useState("(555) 234-5678");
  const [specialRequests, setSpecialRequests] = useState("");

  const [confirmedReservation, setConfirmedReservation] = useState<TableReservation | null>(null);
  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setMounted(true);
    const today = new Date().toISOString().split("T")[0];
    setDate(today);
    if (user) {
      if (user.name) setName(user.name);
      if (user.email) setEmail(user.email);
      if (user.phone) setPhone(user.phone);
    }
  }, [user]);

  const timeSlots = [
    "12:00", "12:30", "13:00", "13:30", "14:00",
    "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim()) return setFormError("Please enter your name.");
    if (!email.trim() || !email.includes("@")) return setFormError("Please enter a valid email address.");
    if (!phone.trim()) return setFormError("Please enter your contact phone number.");

    const res = createReservation({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      seatingArea,
      occasion,
      specialRequests: specialRequests.trim() || undefined,
    });

    setConfirmedReservation(res);
  };

  const handleCopy = () => {
    if (confirmedReservation?.reference) {
      navigator.clipboard.writeText(confirmedReservation.reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <main className="min-h-screen bg-warmCream py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="uppercase tracking-[0.25em] text-terracotta text-xs font-bold bg-terracotta/10 px-4 py-1.5 rounded-full inline-block mb-3">
            Table Reservations
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primaryDark">
            Reserve Your Table at Savora
          </h1>
          <p className="mt-3 text-sm sm:text-base text-mutedText">
            Join us for an unforgettable culinary journey. From private booths to our vibrant garden patio, reserve your dining experience in moments.
          </p>
        </div>

        {confirmedReservation ? (
          /* Confirmation State */
          <div className="bg-white rounded-3xl p-8 sm:p-14 shadow-sm border border-[#E9E2D9] max-w-xl mx-auto text-center">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 ring-8 ring-green-50/50">
              <CheckCircle2 size={44} />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-terracotta bg-terracotta/10 px-3 py-1 rounded-full">
              Booking Confirmed
            </span>

            <h2 className="text-3xl font-serif font-bold text-primaryDark mt-3">
              We Look Forward to Welcoming You!
            </h2>

            <p className="text-mutedText text-sm mt-2 leading-relaxed">
              Your table has been reserved under <span className="font-semibold text-primaryDark">{confirmedReservation.name}</span>.
            </p>

            <div className="my-6 p-5 bg-warmCream/70 rounded-2xl border border-[#E9E2D9] flex items-center justify-between">
              <div className="text-left">
                <span className="text-[11px] uppercase tracking-wider text-mutedText font-semibold block">
                  Reservation Code
                </span>
                <span className="text-xl font-mono font-bold text-primaryDark">
                  {confirmedReservation.reference}
                </span>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-xl border border-gray-200 text-xs font-bold text-primaryDark hover:border-terracotta transition-colors shadow-sm"
              >
                {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} className="text-mutedText" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left p-4 bg-gray-50 rounded-2xl text-xs mb-8">
              <div>
                <span className="text-mutedText block">Date</span>
                <span className="font-bold text-primaryDark mt-0.5 block">{confirmedReservation.date}</span>
              </div>
              <div>
                <span className="text-mutedText block">Time</span>
                <span className="font-bold text-primaryDark mt-0.5 block">{confirmedReservation.time}</span>
              </div>
              <div>
                <span className="text-mutedText block">Party</span>
                <span className="font-bold text-primaryDark mt-0.5 block">{confirmedReservation.guests} Guests</span>
              </div>
              <div>
                <span className="text-mutedText block">Seating</span>
                <span className="font-bold text-terracotta mt-0.5 block capitalize">{confirmedReservation.seatingArea.replace('_', ' ')}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/account"
                className="flex-1 py-3.5 px-6 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-sm transition-colors text-center shadow-md"
              >
                View in My Account
              </Link>
              <button
                onClick={() => setConfirmedReservation(null)}
                className="py-3.5 px-6 rounded-full border border-gray-300 text-primaryDark font-semibold text-sm hover:bg-warmCream transition-colors"
              >
                Book Another Table
              </button>
            </div>
          </div>
        ) : (
          /* Reservation Form */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-10 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-8">
                {/* 1. Date, Time & Party */}
                <div>
                  <h3 className="text-lg font-serif font-bold text-primaryDark mb-4 flex items-center gap-2">
                    <Calendar size={18} className="text-terracotta" />
                    <span>Date, Time &amp; Party Size</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">Date</label>
                      <input
                        type="date"
                        min={todayStr}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">Number of Guests</label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "Guest (Solo dining)" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">Dining Occasion</label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      >
                        <option value="Casual Dining">Casual Dining</option>
                        <option value="Birthday Celebration">Birthday Celebration</option>
                        <option value="Anniversary">Anniversary</option>
                        <option value="Romantic Date">Romantic Date</option>
                        <option value="Business Dinner">Business Dinner</option>
                      </select>
                    </div>
                  </div>

                  {/* Time Slots Chips */}
                  <div>
                    <label className="block text-xs font-semibold text-mutedText mb-2">Available Time Slots</label>
                    <div className="flex flex-wrap gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                            time === slot
                              ? "bg-primaryDark text-white shadow-sm ring-2 ring-primaryDark"
                              : "bg-warmCream/70 text-secondaryDark hover:bg-[#EDE3D5]"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. Seating Preference */}
                <div className="border-t border-gray-100 pt-6">
                  <h3 className="text-lg font-serif font-bold text-primaryDark mb-4 flex items-center gap-2">
                    <UtensilsCrossed size={18} className="text-terracotta" />
                    <span>Seating Preference</span>
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { id: "main", label: "Main Room", desc: "Vibrant dining room atmosphere" },
                      { id: "patio", label: "Garden Patio", desc: "Heated outdoor terrace" },
                      { id: "booth", label: "Romantic Booth", desc: "Private velvet banquette" },
                      { id: "chef_table", label: "Chef's Counter", desc: "Watch our master chefs" },
                    ].map((seat) => (
                      <button
                        key={seat.id}
                        type="button"
                        onClick={() => setSeatingArea(seat.id as any)}
                        className={`p-3.5 rounded-2xl border text-left transition-all ${
                          seatingArea === seat.id
                            ? "border-terracotta bg-terracotta/5 ring-1 ring-terracotta"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="font-bold text-xs sm:text-sm text-primaryDark">{seat.label}</div>
                        <div className="text-[11px] text-mutedText mt-0.5 leading-tight">{seat.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Guest Details */}
                <div className="border-t border-gray-100 pt-6">
                  <h3 className="text-lg font-serif font-bold text-primaryDark mb-4 flex items-center gap-2">
                    <Users size={18} className="text-terracotta" />
                    <span>Contact Details</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elena Rostova"
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="elena@example.com"
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 234-5678"
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-mutedText mb-1.5">Special Dietary / Seating Requests (Optional)</label>
                    <textarea
                      rows={2}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="e.g. Celebrating our 5th anniversary, wheelchair accessibility, quiet corner..."
                      className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                {formError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs flex items-center gap-2">
                    <AlertCircle size={16} />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-sm transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  <Sparkles size={16} />
                  <span>Confirm Table Reservation</span>
                </button>
              </form>
            </div>

            {/* Restaurant Info Sidebar */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-xl text-primaryDark">Dining Information</h3>

                <div className="space-y-3 text-xs text-mutedText">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-terracotta flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-primaryDark">Address</p>
                      <p>123 Culinary Avenue, Foodville, FC 10101</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock size={16} className="text-terracotta flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-primaryDark">Opening Hours</p>
                      <p>Mon - Thu: 12:00 PM – 10:00 PM</p>
                      <p>Fri - Sun: 12:00 PM – 11:30 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone size={16} className="text-terracotta flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-primaryDark">Concierge</p>
                      <p>(555) 010-0123 • reservations@savora.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Wine size={16} className="text-terracotta flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-primaryDark">Dress Code &amp; Policy</p>
                      <p>Smart Casual. Tables are held for up to 15 minutes past reservation time.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Private Dining Callout */}
              <div className="bg-primaryDark text-white p-6 rounded-3xl space-y-3">
                <span className="text-[10px] uppercase tracking-widest text-terracotta font-bold">Private Events</span>
                <h4 className="font-serif font-bold text-lg">Planning a Private Gathering?</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  For parties larger than 12 guests or bespoke wine-pairing banquets, our private dining cellar accommodates up to 40 seated guests.
                </p>
                <Link
                  href="/contact"
                  className="inline-block text-xs font-bold text-terracotta hover:text-white transition-colors underline"
                >
                  Contact Events Concierge &rarr;
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
