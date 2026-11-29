"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useOrdersStore, STATUS_FLOW, STATUS_STEPS } from "@/store/ordersStore";
import {
  Search,
  Clock,
  MapPin,
  Phone,
  CheckCircle2,
  ChefHat,
  Truck,
  Sparkles,
  AlertTriangle,
  ArrowLeft,
  Receipt,
  Store,
} from "lucide-react";

function TrackingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const refParam = searchParams.get("ref") || "";

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const [inputRef, setInputRef] = useState(refParam);
  const orders = useOrdersStore((state) => state.orders);

  // Find order by reference (case-insensitive)
  const order = mounted
    ? orders.find((o) => o.reference.toLowerCase() === refParam.toLowerCase())
    : null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputRef.trim()) {
      router.push(`/order-tracking?ref=${encodeURIComponent(inputRef.trim())}`);
    }
  };

  const getStepIndex = (status: string) => {
    if (status === "cancelled") return -1;
    return STATUS_FLOW.indexOf(status as any);
  };

  const currentStepIndex = order ? getStepIndex(order.status) : 0;

  return (
    <main className="min-h-screen bg-warmCream py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-mutedText hover:text-primaryDark text-xs sm:text-sm font-semibold mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Dining Menu
        </Link>

        {/* Search Bar for Other References */}
        <div className="bg-white p-4 rounded-3xl border border-[#E9E2D9] shadow-sm mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Receipt className="text-terracotta flex-shrink-0" size={24} />
            <div>
              <h3 className="font-serif font-bold text-primaryDark text-sm sm:text-base">
                Track Live Order
              </h3>
              <p className="text-xs text-mutedText">
                Enter your unique Savora ticket reference (e.g. SAV-XXXX-XXXX)
              </p>
            </div>
          </div>

          <form onSubmit={handleSearch} className="flex gap-2 w-full sm:w-auto">
            <input
              type="text"
              placeholder="SAV-XXXX-XXXX"
              value={inputRef}
              onChange={(e) => setInputRef(e.target.value)}
              className="text-xs font-mono uppercase px-4 py-2.5 bg-warmCream rounded-full border border-[#E9E2D9] outline-none focus:border-terracotta flex-1 sm:w-48"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-primaryDark hover:bg-terracotta text-white rounded-full text-xs font-bold transition-colors flex items-center gap-1.5"
            >
              <Search size={14} />
              <span>Track</span>
            </button>
          </form>
        </div>

        {!mounted ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-[#E9E2D9]">
            <div className="flex flex-col items-center gap-3">
              <Clock className="w-8 h-8 text-terracotta animate-pulse" />
              <p className="text-sm text-mutedText font-medium">Loading order details...</p>
            </div>
          </div>
        ) : !order ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-[#E9E2D9]">
            <div className="w-16 h-16 bg-warmCream rounded-full flex items-center justify-center mx-auto mb-4 text-terracotta">
              <Search size={28} />
            </div>
            <h2 className="text-2xl font-serif font-bold text-primaryDark">
              Order not found
            </h2>
            <p className="text-sm text-mutedText max-w-md mx-auto mt-2">
              We couldn't locate an order with reference code{" "}
              <span className="font-mono font-bold text-primaryDark">{refParam || "None"}</span>.
              Please check your confirmation email or order history.
            </p>
            {orders.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-xs text-mutedText mb-3">Or choose from recent demo orders:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {orders.slice(0, 3).map((demo) => (
                    <button
                      key={demo.reference}
                      onClick={() => {
                        setInputRef(demo.reference);
                        router.push(`/order-tracking?ref=${demo.reference}`);
                      }}
                      className="text-xs font-mono bg-warmCream px-3 py-1.5 rounded-full border border-[#E9E2D9] hover:border-terracotta text-secondaryDark font-semibold"
                    >
                      {demo.reference} ({demo.status})
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Status Timeline Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E9E2D9] shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-mutedText font-semibold">
                    Order Reference
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-mono font-bold text-primaryDark mt-0.5">
                    {order.reference}
                  </h1>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wider bg-terracotta/10 text-terracotta">
                    {order.orderType === "delivery"
                      ? "Home Delivery"
                      : order.orderType === "pickup"
                      ? "Takeaway Pickup"
                      : "Dine-In Table"}
                  </span>
                  <span className="text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wider bg-primaryDark text-white">
                    {order.status.replace(/_/g, " ")}
                  </span>
                </div>
              </div>

              {/* Cancelled Banner */}
              {order.status === "cancelled" ? (
                <div className="my-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-700 text-sm">
                  <AlertTriangle size={24} className="flex-shrink-0" />
                  <div>
                    <h4 className="font-bold">This order was cancelled</h4>
                    <p className="text-xs text-red-600 mt-0.5">
                      Reason: {order.cancellationReason || "Cancelled upon restaurant/customer request."}
                    </p>
                  </div>
                </div>
              ) : (
                /* Stepper Timeline */
                <div className="py-8">
                  <div className="relative">
                    {/* Connecting Bar */}
                    <div className="absolute top-5 left-6 right-6 h-1 bg-gray-200 -z-0 hidden md:block">
                      <div
                        className="h-full bg-terracotta transition-all duration-700"
                        style={{
                          width: `${Math.min(
                            100,
                            (currentStepIndex / (STATUS_FLOW.length - 1)) * 100
                          )}%`,
                        }}
                      />
                    </div>

                    {/* Step Nodes */}
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
                      {STATUS_STEPS.slice(0, 5).map((step, idx) => {
                        const isDone = idx < currentStepIndex;
                        const isCurrent = idx === currentStepIndex;

                        return (
                          <div
                            key={step.key}
                            className="flex md:flex-col items-center md:text-center gap-4 md:gap-2"
                          >
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                                isDone
                                  ? "bg-terracotta text-white shadow-md ring-4 ring-terracotta/20"
                                  : isCurrent
                                  ? "bg-primaryDark text-white shadow-lg ring-4 ring-primaryDark/20 animate-pulse"
                                  : "bg-gray-100 text-gray-400 border border-gray-200"
                              }`}
                            >
                              {isDone ? (
                                <CheckCircle2 size={20} />
                              ) : idx === 2 ? (
                                <ChefHat size={18} />
                              ) : idx === 3 ? (
                                <Truck size={18} />
                              ) : idx === 4 ? (
                                <Sparkles size={18} />
                              ) : (
                                idx + 1
                              )}
                            </div>
                            <div>
                              <p
                                className={`text-xs font-bold ${
                                  isCurrent
                                    ? "text-primaryDark"
                                    : isDone
                                    ? "text-terracotta"
                                    : "text-mutedText"
                                }`}
                              >
                                {step.label}
                              </p>
                              <p className="text-[11px] text-mutedText leading-tight mt-0.5">
                                {step.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Estimated Arrival / Status Note */}
              <div className="bg-warmCream/70 p-4 rounded-2xl border border-[#E9E2D9] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-terracotta" />
                  <span className="text-mutedText">Placed at:</span>
                  <span className="font-semibold text-primaryDark">
                    {new Date(order.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-mutedText">Estimated completion:</span>
                  <span className="font-bold text-terracotta text-sm">
                    ~{order.estimatedMinutes} minutes from placement
                  </span>
                </div>
              </div>
            </div>

            {/* Order Details & Summary Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Destination Details */}
              <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-lg text-primaryDark">
                  Delivery &amp; Contact Details
                </h3>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-mutedText block">Customer:</span>
                    <span className="font-bold text-primaryDark text-sm">{order.customerName}</span>
                  </div>
                  <div>
                    <span className="text-mutedText block">Contact:</span>
                    <span className="font-medium text-secondaryDark">
                      {order.customerPhone} • {order.customerEmail}
                    </span>
                  </div>
                  {order.address && (
                    <div className="flex items-start gap-2 pt-2 border-t border-gray-100">
                      <MapPin size={16} className="text-terracotta flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-mutedText block">Delivery Address:</span>
                        <span className="font-medium text-secondaryDark leading-relaxed">
                          {order.address}
                        </span>
                      </div>
                    </div>
                  )}
                  {order.tableNumber && (
                    <div className="flex items-start gap-2 pt-2 border-t border-gray-100">
                      <Store size={16} className="text-terracotta flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-mutedText block">Dine-In Location:</span>
                        <span className="font-bold text-secondaryDark">
                          {order.tableNumber}
                        </span>
                      </div>
                    </div>
                  )}
                  {order.notes && (
                    <div className="bg-warmCream/60 p-3 rounded-xl border border-[#E9E2D9] text-[11px] text-mutedText italic">
                      Special Note: "{order.notes}"
                    </div>
                  )}
                </div>
              </div>

              {/* Items & Payment */}
              <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-lg text-primaryDark mb-3">
                    Dishes Ordered
                  </h3>

                  <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-start text-xs border-b border-gray-100 pb-2"
                      >
                        <div>
                          <span className="font-bold text-primaryDark">
                            {item.quantity} × {item.name}
                          </span>
                          {item.customizations && item.customizations.length > 0 && (
                            <p className="text-[11px] text-mutedText mt-0.5">
                              {item.customizations.map((c) => c.optionName).join(", ")}
                            </p>
                          )}
                          {item.specialInstructions && (
                            <p className="text-[10px] text-terracotta italic">
                              "{item.specialInstructions}"
                            </p>
                          )}
                        </div>
                        <span className="font-semibold text-primaryDark whitespace-nowrap ml-2">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 space-y-1.5 text-xs text-mutedText mt-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium text-primaryDark">${order.subtotal.toFixed(2)}</span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Coupon Discount ({order.couponCode})</span>
                      <span>-${order.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span>{order.delivery === 0 ? "FREE" : `$${order.delivery.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${order.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-primaryDark pt-2 border-t border-gray-100">
                    <span>Total Paid</span>
                    <span className="text-terracotta">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function TrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-warmCream">
          Loading live tracking...
        </div>
      }
    >
      <TrackingContent />
    </Suspense>
  );
}
