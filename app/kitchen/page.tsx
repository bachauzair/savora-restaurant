"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useOrdersStore } from "@/store/ordersStore";
import { useAuthStore } from "@/store/authStore";
import { OrderStatus } from "@/types";
import {
  ChefHat,
  Clock,
  CheckCircle2,
  AlertCircle,
  Truck,
  Store,
  UtensilsCrossed,
  Volume2,
  VolumeX,
  ExternalLink,
  ShieldCheck,
  Flame,
  Check,
  Home,
} from "lucide-react";

export default function KitchenPage() {
  const { orders, updateStatus } = useOrdersStore();
  const user = useAuthStore((state) => state.user);

  const [mounted, setMounted] = useState(false);
  const [activeFilter, setActiveFilter] = useState<"active" | "pending" | "preparing" | "ready" | "all">("active");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Prevent SSR hydration mismatch on timestamps and localStorage state
  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setCurrentTime(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
      <main className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="p-3 bg-amber-600/20 text-amber-500 rounded-2xl animate-pulse">
            <ChefHat size={36} />
          </div>
          <h2 className="text-lg font-bold text-stone-200">Loading Savora Kitchen Display...</h2>
          <p className="text-xs text-stone-500">Connecting to live ticket preparation stream</p>
        </div>
      </main>
    );
  }

  // Filter orders
  const kitchenOrders = orders.filter((order) => {
    if (activeFilter === "active") {
      return ["pending", "confirmed", "preparing", "ready"].includes(order.status);
    }
    if (activeFilter === "all") return true;
    return order.status === activeFilter;
  });

  const getElapsedMinutes = (dateStr: string) => {
    const diff = currentTime.getTime() - new Date(dateStr).getTime();
    return Math.max(0, Math.floor(diff / 60000));
  };

  const handleNextStatus = (ref: string, currentStatus: OrderStatus) => {
    if (currentStatus === "pending" || currentStatus === "confirmed") {
      updateStatus(ref, "preparing");
    } else if (currentStatus === "preparing") {
      updateStatus(ref, "ready");
    } else if (currentStatus === "ready") {
      updateStatus(ref, "completed");
    }
  };

  return (
    <main className="min-h-screen bg-stone-900 text-stone-100 flex flex-col font-sans">
      {/* High-Contrast Kitchen Header */}
      <header className="bg-stone-950 border-b border-stone-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-600 rounded-xl text-white shadow-md">
            <ChefHat size={26} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white">
                Savora Kitchen Display System (KDS)
              </h1>
              <span className="bg-amber-500/20 text-amber-400 text-xs px-2.5 py-0.5 rounded-full font-bold">
                Station 1 • Main Cook Line
              </span>
            </div>
            <p className="text-xs text-stone-400">
              Live Preparation Queue • Staff: {user?.role === "kitchen" ? user.name : "Chef Marco Rossi (Head Chef)"}
            </p>
          </div>
        </div>

        {/* Live Clock & Quick Controls */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-lg font-mono font-bold text-amber-400">
              {currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </div>
            <div className="text-[11px] text-stone-400">
              {kitchenOrders.length} active tickets
            </div>
          </div>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl border transition-colors ${
              soundEnabled
                ? "border-stone-700 bg-stone-800 text-amber-400"
                : "border-stone-800 text-stone-500"
            }`}
            title={soundEnabled ? "Ticket Chime Active" : "Ticket Chime Muted"}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          <Link
            href="/admin"
            className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold rounded-xl border border-stone-700 transition-colors flex items-center gap-1.5"
          >
            <ShieldCheck size={14} /> Admin Overview
          </Link>

          <Link
            href="/"
            className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold rounded-xl border border-stone-700 transition-colors flex items-center gap-1.5"
            title="Return to Public Storefront"
          >
            <Home size={14} /> Storefront
          </Link>
        </div>
      </header>

      {/* Filter Tabs Bar */}
      <div className="bg-stone-950/80 border-b border-stone-800 px-6 py-3 flex gap-2 overflow-x-auto scrollbar-none">
        {[
          { id: "active", label: "Active Kitchen Tickets" },
          { id: "pending", label: "New / Incoming" },
          { id: "preparing", label: "Cooking / On the Line" },
          { id: "ready", label: "Ready to Dispatch" },
          { id: "all", label: "Full Shift History" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeFilter === tab.id
                ? "bg-amber-600 text-white shadow-md"
                : "bg-stone-800 text-stone-400 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Ticket Grid */}
      <div className="flex-1 p-6 overflow-y-auto">
        {kitchenOrders.length === 0 ? (
          <div className="h-full min-h-[55vh] flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 bg-stone-800 rounded-full flex items-center justify-center text-stone-600 mb-4">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-xl font-bold text-stone-300">All Orders Caught Up!</h2>
            <p className="text-xs text-stone-500 max-w-sm mt-1">
              There are no active orders waiting in the "{activeFilter}" queue. New online orders from customers will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {kitchenOrders.map((order) => {
              const elapsed = getElapsedMinutes(order.createdAt);
              // Timer coloring: green < 12m, yellow 12-25m, red > 25m
              const timerColor =
                elapsed < 12
                  ? "bg-emerald-950/80 text-emerald-400 border-emerald-800"
                  : elapsed < 25
                  ? "bg-amber-950/80 text-amber-400 border-amber-800"
                  : "bg-rose-950/80 text-rose-400 border-rose-800 animate-pulse";

              return (
                <div
                  key={order.reference}
                  className="bg-stone-800/90 rounded-2xl border border-stone-700 shadow-xl overflow-hidden flex flex-col justify-between"
                >
                  {/* Ticket Header */}
                  <div className="p-4 border-b border-stone-700 bg-stone-900 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-lg text-white">
                        {order.reference}
                      </span>
                      <div className={`px-2.5 py-1 rounded-lg border text-xs font-mono font-bold flex items-center gap-1 ${timerColor}`}>
                        <Clock size={12} />
                        <span>{elapsed}m ago</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-300 font-semibold">{order.customerName}</span>
                      <span className="flex items-center gap-1 font-semibold text-amber-400">
                        {order.orderType === "delivery" ? (
                          <>
                            <Truck size={13} /> Delivery
                          </>
                        ) : order.orderType === "pickup" ? (
                          <>
                            <Store size={13} /> Pickup
                          </>
                        ) : (
                          <>
                            <UtensilsCrossed size={13} /> {order.tableNumber || "Dine-In"}
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Items Body */}
                  <div className="p-4 flex-1 space-y-3 overflow-y-auto max-h-72">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-stone-900/70 p-3 rounded-xl border border-stone-700/60"
                      >
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-bold text-stone-100 text-sm">
                            <span className="text-amber-400 text-base font-mono mr-1.5">
                              {item.quantity}×
                            </span>
                            {item.name}
                          </span>
                        </div>

                        {/* Highlighted customizations */}
                        {item.customizations && item.customizations.length > 0 && (
                          <div className="mt-2 space-y-1">
                            {item.customizations.map((c, i) => (
                              <p
                                key={i}
                                className="text-xs font-bold text-amber-300 uppercase tracking-wide bg-amber-950/50 px-2 py-0.5 rounded border border-amber-900/60"
                              >
                                ⚡ {c.groupName}: {c.optionName}
                              </p>
                            ))}
                          </div>
                        )}

                        {item.specialInstructions && (
                          <p className="mt-1.5 text-xs text-rose-300 italic font-medium bg-rose-950/40 p-1.5 rounded border border-rose-900/50">
                            Note: "{item.specialInstructions}"
                          </p>
                        )}
                      </div>
                    ))}

                    {order.notes && (
                      <div className="bg-amber-950/40 p-2.5 rounded-xl border border-amber-900/50 text-xs text-amber-300">
                        <span className="font-bold">Ticket Note:</span> "{order.notes}"
                      </div>
                    )}
                  </div>

                  {/* Status Action Buttons Footer */}
                  <div className="p-3 border-t border-stone-700 bg-stone-900 flex items-center justify-between gap-2">
                    <span className="text-xs uppercase font-bold text-stone-400 px-2">
                      {order.status}
                    </span>

                    {order.status === "pending" || order.status === "confirmed" ? (
                      <button
                        onClick={() => handleNextStatus(order.reference, order.status)}
                        className="flex-1 py-2.5 px-4 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-md"
                      >
                        <Flame size={14} /> Start Cooking
                      </button>
                    ) : order.status === "preparing" ? (
                      <button
                        onClick={() => handleNextStatus(order.reference, order.status)}
                        className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-md"
                      >
                        <Check size={14} /> Mark Dish Ready
                      </button>
                    ) : order.status === "ready" ? (
                      <button
                        onClick={() => handleNextStatus(order.reference, order.status)}
                        className="flex-1 py-2.5 px-4 bg-stone-700 hover:bg-stone-600 text-stone-200 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 size={14} /> Complete &amp; Clear
                      </button>
                    ) : (
                      <span className="text-xs text-stone-500 italic pr-2">Completed</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
