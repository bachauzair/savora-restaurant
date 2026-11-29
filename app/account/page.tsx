"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useOrdersStore } from "@/store/ordersStore";
import { useReservationsStore } from "@/store/reservationsStore";
import { useCartStore } from "@/store/cartStore";
import {
  User,
  ShoppingBag,
  Calendar,
  MapPin,
  Settings,
  LogOut,
  ExternalLink,
  RotateCcw,
  Plus,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  ChefHat,
  ArrowRight,
  Loader2,
} from "lucide-react";

export default function AccountPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { user, isAuthenticated, logout, addAddress, removeAddress, updateProfile } = useAuthStore();
  const orders = useOrdersStore((state) => state.orders);
  const reservations = useReservationsStore((state) => state.reservations);
  const addCustomItem = useCartStore((state) => state.addCustomItem);

  const [activeTab, setActiveTab] = useState<"orders" | "reservations" | "addresses" | "profile">("orders");
  const [newAddressInput, setNewAddressInput] = useState("");
  const [reorderSuccessMsg, setReorderSuccessMsg] = useState("");

  if (!mounted) {
    return (
      <main className="min-h-[70vh] bg-warmCream flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-terracotta animate-spin" />
          <p className="text-sm text-mutedText font-medium">Loading your account...</p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <main className="min-h-[70vh] bg-warmCream flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-sm border border-[#E9E2D9]">
          <div className="w-16 h-16 bg-warmCream rounded-full flex items-center justify-center mx-auto mb-4 text-terracotta">
            <User size={32} />
          </div>
          <h1 className="text-2xl font-serif font-bold text-primaryDark">Sign In Required</h1>
          <p className="text-sm text-mutedText mt-2 mb-6">
            Please log in or register to access your personal Savora dashboard.
          </p>
          <Link
            href="/account/login"
            className="w-full inline-block bg-primaryDark hover:bg-terracotta text-white py-3.5 rounded-full font-bold text-sm transition-colors shadow-md"
          >
            Go to Login
          </Link>
        </div>
      </main>
    );
  }

  // Filter orders and reservations for this user
  const userOrders = orders.filter(
    (o) =>
      o.customerEmail.toLowerCase() === user.email.toLowerCase() ||
      user.role === "admin"
  );

  const userReservations = reservations.filter(
    (r) =>
      r.email.toLowerCase() === user.email.toLowerCase() ||
      user.role === "admin"
  );

  const handleReorder = (order: typeof orders[0]) => {
    order.items.forEach((item) => {
      addCustomItem({
        menuItemId: item.menuItemId,
        name: item.name,
        basePrice: item.basePrice,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        customizations: item.customizations,
        specialInstructions: item.specialInstructions,
      });
    });
    setReorderSuccessMsg(`Added all items from ${order.reference} to your cart!`);
    setTimeout(() => setReorderSuccessMsg(""), 3000);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAddressInput.trim()) {
      addAddress(newAddressInput.trim());
      setNewAddressInput("");
    }
  };

  return (
    <main className="min-h-screen bg-warmCream py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Account Header */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E2D9] shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primaryDark text-white flex items-center justify-center font-serif text-2xl font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-serif font-bold text-primaryDark">{user.name}</h1>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-terracotta/10 text-terracotta">
                  {user.role}
                </span>
              </div>
              <p className="text-xs text-mutedText mt-0.5">
                {user.email} {user.phone && `• ${user.phone}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user.role === "admin" && (
              <Link
                href="/admin"
                className="px-4 py-2 bg-primaryDark text-white rounded-full text-xs font-bold hover:bg-terracotta transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <ShieldCheck size={14} /> Admin Dashboard
              </Link>
            )}
            {(user.role === "kitchen" || user.role === "admin") && (
              <Link
                href="/kitchen"
                className="px-4 py-2 bg-secondaryDark text-white rounded-full text-xs font-bold hover:bg-terracotta transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <ChefHat size={14} /> Kitchen KDS
              </Link>
            )}
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="px-4 py-2 border border-gray-300 hover:border-red-500 hover:text-red-600 rounded-full text-xs font-semibold text-secondaryDark transition-colors flex items-center gap-1.5"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>

        {reorderSuccessMsg && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-2xl text-xs sm:text-sm font-semibold flex items-center justify-between">
            <span>{reorderSuccessMsg}</span>
            <Link href="/cart" className="underline font-bold text-primaryDark">
              View Cart &rarr;
            </Link>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none mb-6">
          {[
            { id: "orders", label: "Order History", icon: <ShoppingBag size={16} />, count: userOrders.length },
            { id: "reservations", label: "Table Bookings", icon: <Calendar size={16} />, count: userReservations.length },
            { id: "addresses", label: "Saved Addresses", icon: <MapPin size={16} /> },
            { id: "profile", label: "Profile Settings", icon: <Settings size={16} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-primaryDark text-white shadow-sm"
                  : "bg-white text-secondaryDark hover:bg-[#EDE3D5] border border-[#E9E2D9]"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full ${
                    activeTab === tab.id ? "bg-white/20 text-white" : "bg-warmCream text-primaryDark font-mono"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {userOrders.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E9E2D9]">
                <ShoppingBag size={40} className="mx-auto text-terracotta/40 mb-3" />
                <h3 className="text-xl font-serif font-bold text-primaryDark">No past orders yet</h3>
                <p className="text-xs text-mutedText mt-1 mb-6">Explore our menu and place your first order.</p>
                <Link
                  href="/menu"
                  className="px-6 py-2.5 rounded-full bg-primaryDark text-white text-xs font-bold hover:bg-terracotta transition-colors"
                >
                  Explore Menu
                </Link>
              </div>
            ) : (
              userOrders.map((order) => (
                <div
                  key={order.reference}
                  className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm flex flex-col md:flex-row justify-between gap-6"
                >
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-base text-primaryDark">
                        {order.reference}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primaryDark text-white">
                        {order.status.replace(/_/g, " ")}
                      </span>
                      <span className="text-xs text-mutedText">
                        • {new Date(order.createdAt).toLocaleDateString()} at{" "}
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>

                    {/* Ordered items preview */}
                    <div className="space-y-1 text-xs text-secondaryDark">
                      {order.items.map((item, idx) => (
                        <p key={idx} className="text-mutedText">
                          <span className="font-semibold text-primaryDark">{item.quantity} × {item.name}</span>
                          {item.customizations && ` (${item.customizations.map((c) => c.optionName).join(", ")})`}
                        </p>
                      ))}
                    </div>

                    <p className="text-xs text-mutedText">
                      Total: <span className="font-bold text-terracotta">${order.total.toFixed(2)}</span> • {order.orderType}
                    </p>
                  </div>

                  <div className="flex flex-row md:flex-col justify-end gap-2 items-center md:items-end">
                    <Link
                      href={`/order-tracking?ref=${order.reference}`}
                      className="px-4 py-2 rounded-full border border-gray-300 text-xs font-bold text-primaryDark hover:bg-warmCream transition-colors flex items-center gap-1.5"
                    >
                      <span>Track Order</span>
                      <ExternalLink size={13} />
                    </Link>

                    <button
                      onClick={() => handleReorder(order)}
                      className="px-4 py-2 rounded-full bg-terracotta hover:bg-primaryDark text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
                    >
                      <RotateCcw size={13} />
                      <span>Reorder Meal</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "reservations" && (
          <div className="space-y-4">
            {userReservations.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E9E2D9]">
                <Calendar size={40} className="mx-auto text-terracotta/40 mb-3" />
                <h3 className="text-xl font-serif font-bold text-primaryDark">No reservations on file</h3>
                <p className="text-xs text-mutedText mt-1 mb-6">Book an intimate table or booth at Savora.</p>
                <Link
                  href="/reservations"
                  className="px-6 py-2.5 rounded-full bg-primaryDark text-white text-xs font-bold hover:bg-terracotta transition-colors"
                >
                  Book a Table
                </Link>
              </div>
            ) : (
              userReservations.map((res) => (
                <div
                  key={res.id}
                  className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-base text-primaryDark">{res.reference}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-terracotta/10 text-terracotta">
                        {res.status}
                      </span>
                    </div>
                    <div className="text-xs text-mutedText mt-2 space-y-0.5">
                      <p>
                        <span className="font-semibold text-primaryDark">Date &amp; Time:</span> {res.date} at {res.time}
                      </p>
                      <p>
                        <span className="font-semibold text-primaryDark">Party:</span> {res.guests} Guests • Seating: {res.seatingArea.replace('_', ' ')}
                      </p>
                      {res.occasion && (
                        <p>
                          <span className="font-semibold text-primaryDark">Occasion:</span> {res.occasion}
                        </p>
                      )}
                    </div>
                  </div>

                  <Link
                    href="/reservations"
                    className="px-4 py-2 rounded-full border border-gray-300 text-xs font-semibold hover:border-terracotta transition-colors"
                  >
                    Reserve Another
                  </Link>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "addresses" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-6">
            <h3 className="font-serif font-bold text-xl text-primaryDark">Saved Delivery Locations</h3>

            <div className="space-y-3">
              {user.savedAddresses?.map((addr, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 rounded-2xl bg-warmCream/50 border border-[#E9E2D9]"
                >
                  <div className="flex items-center gap-3">
                    <MapPin size={18} className="text-terracotta" />
                    <span className="text-xs sm:text-sm font-medium text-secondaryDark">{addr}</span>
                  </div>
                  <button
                    onClick={() => removeAddress(idx)}
                    className="text-mutedText hover:text-red-500 transition-colors p-1"
                    title="Remove address"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddAddress} className="pt-4 border-t border-gray-100 flex gap-2">
              <input
                type="text"
                placeholder="Add new delivery address (e.g. 500 Park Ave, Suite 10)"
                value={newAddressInput}
                onChange={(e) => setNewAddressInput(e.target.value)}
                className="flex-1 text-xs px-4 py-3 rounded-full bg-warmCream border border-[#E9E2D9] outline-none focus:border-terracotta"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-full bg-primaryDark hover:bg-terracotta text-white text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Plus size={14} /> Add Address
              </button>
            </form>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E2D9] shadow-sm max-w-xl">
            <h3 className="font-serif font-bold text-xl text-primaryDark mb-6">Profile Settings</h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-mutedText mb-1">Full Name</label>
                <input
                  type="text"
                  defaultValue={user.name}
                  onBlur={(e) => updateProfile({ name: e.target.value })}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Email Address</label>
                <input
                  type="email"
                  defaultValue={user.email}
                  disabled
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-mutedText cursor-not-allowed"
                />
                <span className="text-[10px] text-mutedText mt-0.5 block">Email cannot be changed directly</span>
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Phone Number</label>
                <input
                  type="tel"
                  defaultValue={user.phone || ""}
                  onBlur={(e) => updateProfile({ phone: e.target.value })}
                  placeholder="(555) 234-5678"
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Account Role</label>
                <input
                  type="text"
                  defaultValue={user.role}
                  disabled
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-mutedText uppercase font-bold"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
