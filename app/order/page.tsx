"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useOrdersStore } from "@/store/ordersStore";
import { useAuthStore } from "@/store/authStore";
import { OrderType } from "@/types";
import {
  CreditCard,
  Truck,
  Store,
  UtensilsCrossed,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  Banknote,
  AlertCircle,
  Tag,
} from "lucide-react";
import Link from "next/link";

export default function OrderPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { items, appliedCoupon, clearCart, getTotals } = useCartStore();
  const placeOrder = useOrdersStore((state) => state.placeOrder);
  const user = useAuthStore((state) => state.user);

  const { subtotal, discountAmount, deliveryFee, tax, total } = getTotals();

  // Form State
  const [orderType, setOrderType] = useState<OrderType>("delivery");
  const [scheduleType, setScheduleType] = useState<"asap" | "later">("asap");
  const [scheduledTime, setScheduledTime] = useState("19:30");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash" | "restaurant_pay">("card");

  const [customerName, setCustomerName] = useState(user?.name || "Elena Rostova");
  const [customerEmail, setCustomerEmail] = useState(user?.email || "elena@example.com");
  const [customerPhone, setCustomerPhone] = useState(user?.phone || "(555) 234-5678");

  const [address, setAddress] = useState(user?.savedAddresses?.[0] || "742 Evergreen Terrace");
  const [apartment, setApartment] = useState("Apt 4B");
  const [city, setCity] = useState("Foodville");
  const [deliveryNotes, setDeliveryNotes] = useState("Ring buzzer 4412");
  const [tableNumber, setTableNumber] = useState("Table 7");

  // Demo Card Fields
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExp, setCardExp] = useState("12/28");
  const [cardCvc, setCardCvc] = useState("123");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  if (!mounted) {
    return (
      <main className="min-h-[70vh] bg-warmCream flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-terracotta animate-spin" />
          <p className="text-sm text-mutedText font-medium">Preparing checkout...</p>
        </div>
      </main>
    );
  }

  if (items.length === 0 && !submitting) {
    return (
      <main className="min-h-[70vh] bg-warmCream flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-sm border border-[#E9E2D9]">
          <h1 className="text-2xl font-serif font-bold text-primaryDark">Your bag is empty</h1>
          <p className="mt-2 text-sm text-mutedText">
            Please add your favorite items from our menu before proceeding to checkout.
          </p>
          <Link
            href="/menu"
            className="mt-6 inline-block bg-primaryDark hover:bg-terracotta text-white px-8 py-3 rounded-full font-bold text-sm transition-colors"
          >
            Explore Menu
          </Link>
        </div>
      </main>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!customerName.trim()) return setFormError("Please enter your name.");
    if (!customerEmail.trim() || !customerEmail.includes("@"))
      return setFormError("Please enter a valid email address.");
    if (!customerPhone.trim()) return setFormError("Please enter your contact phone number.");

    if (orderType === "delivery" && (!address.trim() || !city.trim())) {
      return setFormError("Please provide your complete delivery street address and city.");
    }

    setSubmitting(true);

    try {
      const fullAddress =
        orderType === "delivery"
          ? `${address.trim()}${apartment ? `, ${apartment}` : ""}, ${city.trim()}`
          : undefined;

      const placed = placeOrder({
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        orderType,
        address: fullAddress,
        tableNumber: orderType === "dine_in" ? tableNumber : undefined,
        items,
        subtotal,
        discount: discountAmount,
        couponCode: appliedCoupon?.code,
        delivery: orderType === "delivery" ? deliveryFee : 0,
        tax,
        total: orderType === "delivery" ? total : subtotal - discountAmount + tax,
        paymentMethod,
        paymentStatus: paymentMethod === "card" ? "paid" : "pending",
        notes: deliveryNotes.trim() || undefined,
        estimatedMinutes: orderType === "delivery" ? 35 : 20,
      });

      clearCart();
      router.push(`/order-confirmation?ref=${encodeURIComponent(placed.reference)}`);
    } catch (err) {
      console.error(err);
      setFormError("Failed to process order. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-warmCream py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <span className="uppercase tracking-[0.2em] text-terracotta text-xs font-bold bg-terracotta/10 px-3 py-1 rounded-full">
            Secure Checkout
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primaryDark mt-2">
            Complete Your Savora Order
          </h1>
          <p className="text-mutedText mt-2 text-sm sm:text-base">
            Review your order preferences, delivery instructions, and payment method.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Checkout Steps */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Order Type */}
            <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
              <h2 className="text-lg font-serif font-bold text-primaryDark mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primaryDark text-white text-xs flex items-center justify-center font-sans">
                  1
                </span>
                Order Type &amp; Scheduling
              </h2>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { id: "delivery", label: "Home Delivery", icon: <Truck size={18} />, desc: "To your door" },
                  { id: "pickup", label: "Restaurant Pickup", icon: <Store size={18} />, desc: "Collect at venue" },
                  { id: "dine_in", label: "Dine-In Table", icon: <UtensilsCrossed size={18} />, desc: "At restaurant" },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setOrderType(type.id as OrderType)}
                    className={`p-4 rounded-2xl border text-center transition-all ${
                      orderType === type.id
                        ? "border-terracotta bg-terracotta/5 ring-1 ring-terracotta text-primaryDark"
                        : "border-gray-200 hover:border-gray-300 text-mutedText bg-white"
                    }`}
                  >
                    <div className="flex justify-center mb-1 text-terracotta">{type.icon}</div>
                    <div className="font-semibold text-xs sm:text-sm text-primaryDark">{type.label}</div>
                    <div className="text-[11px] text-mutedText mt-0.5">{type.desc}</div>
                  </button>
                ))}
              </div>

              {/* Schedule options */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-4 text-sm">
                <span className="text-xs font-semibold text-mutedText">When:</span>
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium">
                  <input
                    type="radio"
                    name="timing"
                    checked={scheduleType === "asap"}
                    onChange={() => setScheduleType("asap")}
                    className="accent-terracotta"
                  />
                  <span>As soon as possible (~30-40 min)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium">
                  <input
                    type="radio"
                    name="timing"
                    checked={scheduleType === "later"}
                    onChange={() => setScheduleType("later")}
                    className="accent-terracotta"
                  />
                  <span>Schedule for later today</span>
                </label>

                {scheduleType === "later" && (
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="text-xs px-3 py-1.5 border border-gray-300 rounded-lg outline-none focus:border-terracotta"
                  />
                )}
              </div>
            </div>

            {/* Step 2: Customer Contact */}
            <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
              <h2 className="text-lg font-serif font-bold text-primaryDark mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primaryDark text-white text-xs flex items-center justify-center font-sans">
                  2
                </span>
                Customer Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-mutedText mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Elena Rostova"
                    className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-mutedText mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="elena@example.com"
                    className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-mutedText mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="(555) 234-5678"
                    className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Location / Delivery Address */}
            <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
              <h2 className="text-lg font-serif font-bold text-primaryDark mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primaryDark text-white text-xs flex items-center justify-center font-sans">
                  3
                </span>
                {orderType === "delivery"
                  ? "Delivery Location"
                  : orderType === "pickup"
                  ? "Pickup Location"
                  : "Dine-In Details"}
              </h2>

              {orderType === "delivery" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="742 Evergreen Terrace"
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">
                        Apt / Suite / Floor
                      </label>
                      <input
                        type="text"
                        value={apartment}
                        onChange={(e) => setApartment(e.target.value)}
                        placeholder="Apt 4B"
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Foodville"
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-mutedText mb-1.5">
                        Driver / Drop-off Instructions
                      </label>
                      <input
                        type="text"
                        value={deliveryNotes}
                        onChange={(e) => setDeliveryNotes(e.target.value)}
                        placeholder="e.g. Leave at door, gate code #4412"
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>
                  </div>
                </div>
              )}

              {orderType === "pickup" && (
                <div className="bg-warmCream/60 p-4 rounded-2xl border border-[#E9E2D9] text-sm">
                  <p className="font-semibold text-primaryDark">Savora Kitchen &amp; Bar</p>
                  <p className="text-mutedText text-xs mt-1">123 Culinary Avenue, Foodville, FC 10101</p>
                  <p className="text-terracotta text-xs font-medium mt-2">
                    Orders are packed at the pickup counter within ~20 minutes of placement.
                  </p>
                </div>
              )}

              {orderType === "dine_in" && (
                <div>
                  <label className="block text-xs font-semibold text-mutedText mb-1.5">
                    Table Number or Area
                  </label>
                  <input
                    type="text"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    placeholder="e.g. Table 7, Booth 3, or Bar"
                    className="w-full max-w-xs text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                  />
                  <p className="text-xs text-mutedText mt-1.5">
                    Our waitstaff will serve your dishes directly to your table as they finish cooking.
                  </p>
                </div>
              )}
            </div>

            {/* Step 4: Payment Method */}
            <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm">
              <h2 className="text-lg font-serif font-bold text-primaryDark mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primaryDark text-white text-xs flex items-center justify-center font-sans">
                  4
                </span>
                Payment Options (Demo Mode)
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    paymentMethod === "card"
                      ? "border-terracotta bg-terracotta/5 ring-1 ring-terracotta"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <CreditCard size={20} className="text-terracotta mb-2" />
                  <div className="font-bold text-xs sm:text-sm text-primaryDark">Debit / Credit Card</div>
                  <div className="text-[11px] text-mutedText">Stripe-Ready Test Mode</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("cash")}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    paymentMethod === "cash"
                      ? "border-terracotta bg-terracotta/5 ring-1 ring-terracotta"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Banknote size={20} className="text-terracotta mb-2" />
                  <div className="font-bold text-xs sm:text-sm text-primaryDark">Cash on Delivery</div>
                  <div className="text-[11px] text-mutedText">Pay upon receiving food</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("restaurant_pay")}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    paymentMethod === "restaurant_pay"
                      ? "border-terracotta bg-terracotta/5 ring-1 ring-terracotta"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Store size={20} className="text-terracotta mb-2" />
                  <div className="font-bold text-xs sm:text-sm text-primaryDark">Pay at Venue</div>
                  <div className="text-[11px] text-mutedText">Card or cash at register</div>
                </button>
              </div>

              {/* Card Inputs Simulation */}
              {paymentMethod === "card" && (
                <div className="bg-warmCream/40 p-4 rounded-2xl border border-[#E9E2D9] space-y-3">
                  <div className="flex items-center justify-between text-xs text-mutedText">
                    <span className="font-semibold text-primaryDark">Test Mode Active</span>
                    <span className="flex items-center gap-1 text-green-700">
                      <ShieldCheck size={14} /> 256-Bit SSL Demo Sandbox
                    </span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-mutedText mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 •••• •••• 4242"
                      className="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-terracotta"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-mutedText mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={cardExp}
                        onChange={(e) => setCardExp(e.target.value)}
                        placeholder="MM / YY"
                        className="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-terracotta"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-mutedText mb-1">
                        CVC / CVV
                      </label>
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="CVC"
                        className="w-full text-xs font-mono px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-terracotta"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {formError && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs sm:text-sm flex items-center gap-2">
                <AlertCircle size={18} className="flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}
          </div>

          {/* Sticky Order Summary */}
          <div>
            <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm sticky top-24 space-y-6">
              <h2 className="text-xl font-serif font-bold text-primaryDark">
                Order Review
              </h2>

              {/* Items List */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="text-xs flex justify-between gap-2 border-b border-gray-100 pb-2.5">
                    <div>
                      <span className="font-bold text-primaryDark">
                        {item.quantity} × {item.name}
                      </span>
                      {item.customizations && (
                        <p className="text-[10px] text-mutedText mt-0.5">
                          {item.customizations.map((c) => c.optionName).join(", ")}
                        </p>
                      )}
                    </div>
                    <span className="font-semibold text-primaryDark whitespace-nowrap">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Financial Calculation */}
              <div className="space-y-2 text-xs text-mutedText border-t border-gray-100 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-primaryDark">${subtotal.toFixed(2)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span className="flex items-center gap-1">
                      <Tag size={12} /> Coupon ({appliedCoupon?.code})
                    </span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span>
                    {orderType === "delivery"
                      ? deliveryFee === 0
                        ? "FREE"
                        : `$${deliveryFee.toFixed(2)}`
                      : "N/A"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Sales Tax (8.25%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-xl font-bold text-primaryDark pt-3 border-t border-gray-100">
                  <span>Grand Total</span>
                  <span className="text-terracotta">
                    ${(orderType === "delivery" ? total : subtotal - discountAmount + tax).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primaryDark hover:bg-terracotta text-white py-4 rounded-full font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.99]"
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Transmitting to Kitchen...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    <span>
                      Place Order · $
                      {(orderType === "delivery" ? total : subtotal - discountAmount + tax).toFixed(2)}
                    </span>
                  </>
                )}
              </button>

              <div className="text-[11px] text-center text-mutedText space-y-1">
                <p>🔒 Instant confirmation &amp; live ticket dispatch</p>
                <p className="text-stone-400">Sample restaurant demo • No card will be charged</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
