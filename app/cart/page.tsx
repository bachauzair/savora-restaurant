"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Tag,
  Check,
  AlertCircle,
  Truck,
  ArrowLeft,
  Loader2,
} from "lucide-react";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    items,
    appliedCoupon,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    getTotals,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{ isError: boolean; message: string } | null>(null);

  const { subtotal, discountAmount, deliveryFee, tax, total } = getTotals();
  const freeDeliveryThreshold = 40;
  const amountToFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback({
      isError: !res.success,
      message: res.message,
    });
    if (res.success) setCouponInput("");
    setTimeout(() => setCouponFeedback(null), 4000);
  };

  if (!mounted) {
    return (
      <main className="min-h-[70vh] bg-warmCream flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-terracotta animate-spin" />
          <p className="text-sm text-mutedText font-medium">Loading your bag...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-warmCream py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb / Back */}
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-mutedText hover:text-primaryDark text-sm font-semibold mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Menu
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primaryDark">
              Your Shopping Bag
            </h1>
            <p className="text-mutedText mt-2">
              Review your culinary selections before completing your reservation or delivery.
            </p>
          </div>
          <span className="text-sm font-semibold text-terracotta mt-2 md:mt-0">
            {items.reduce((s, i) => s + i.quantity, 0)} items in bag
          </span>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 sm:p-20 text-center shadow-sm border border-[#E9E2D9]">
            <div className="w-20 h-20 bg-warmCream rounded-full flex items-center justify-center mx-auto mb-6 text-terracotta/40">
              <ShoppingBag size={40} />
            </div>
            <h2 className="text-2xl font-serif font-bold text-primaryDark mb-2">
              Your bag is currently empty
            </h2>
            <p className="text-mutedText max-w-md mx-auto mb-8">
              Explore our menu of stone-baked pizzas, artisanal handmade pastas, and chef special burgers.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-primaryDark hover:bg-terracotta text-white px-8 py-3.5 rounded-full font-bold text-sm transition-all shadow-md"
            >
              <span>Explore Our Menu</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              {/* Free Delivery Bar */}
              <div className="bg-white p-4 rounded-2xl border border-[#E9E2D9] shadow-sm flex items-center gap-3">
                <div className="p-2 bg-terracotta/10 text-terracotta rounded-full">
                  <Truck size={20} />
                </div>
                <div className="flex-1">
                  {amountToFreeDelivery > 0 ? (
                    <p className="text-xs sm:text-sm text-secondaryDark">
                      Add <span className="font-bold text-terracotta">${amountToFreeDelivery.toFixed(2)}</span> more to qualify for <span className="font-bold">FREE Delivery</span>!
                    </p>
                  ) : (
                    <p className="text-xs sm:text-sm text-green-700 font-semibold">
                      🎉 You have qualified for FREE Home Delivery!
                    </p>
                  )}
                  <div className="w-full bg-warmCream h-1.5 rounded-full mt-2 overflow-hidden">
                    <div
                      className="bg-terracotta h-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, (subtotal / freeDeliveryThreshold) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-5 rounded-2xl border border-[#E9E2D9] shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                      />
                    )}
                    <div>
                      <h3 className="font-serif font-bold text-lg text-primaryDark">
                        {item.name}
                      </h3>
                      <p className="text-xs text-mutedText">
                        Base: ${item.basePrice.toFixed(2)}
                      </p>

                      {item.customizations && item.customizations.length > 0 && (
                        <div className="mt-1 space-y-0.5">
                          {item.customizations.map((c, i) => (
                            <span
                              key={i}
                              className="inline-block text-[11px] bg-warmCream px-2 py-0.5 rounded-md text-secondaryDark mr-1 mb-1 border border-[#E9E2D9]"
                            >
                              {c.optionName} {c.price > 0 && `(+$${c.price.toFixed(2)})`}
                            </span>
                          ))}
                        </div>
                      )}

                      {item.specialInstructions && (
                        <p className="text-xs text-terracotta italic mt-1">
                          Note: "{item.specialInstructions}"
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto sm:gap-6 pt-3 sm:pt-0 border-t sm:border-0 border-gray-100">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-gray-300 rounded-full px-2 py-1 bg-warmCream/30">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-mutedText hover:text-terracotta"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-primaryDark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-mutedText hover:text-terracotta"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-bold text-primaryDark">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 mt-1"
                      >
                        <Trash2 size={12} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar Summary */}
            <div className="space-y-6">
              {/* Order Summary Box */}
              <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-5">
                <h2 className="text-xl font-serif font-bold text-primaryDark">
                  Order Summary
                </h2>

                {/* Coupon Code Section */}
                <div className="border-b border-gray-100 pb-5">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-green-50 border border-green-200 p-3 rounded-xl text-xs text-green-800">
                      <div>
                        <div className="flex items-center gap-1 font-bold">
                          <Tag size={13} /> {appliedCoupon.code}
                        </div>
                        <p className="text-[11px] text-green-700 mt-0.5">
                          {appliedCoupon.description}
                        </p>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-red-600 hover:text-red-800 font-semibold underline text-xs"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="space-y-2">
                      <label className="text-xs font-semibold text-mutedText block">
                        Promotional Coupon
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="e.g. SAVORA10, WELCOME20"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          className="flex-1 uppercase text-xs px-3.5 py-2.5 bg-warmCream rounded-xl border border-[#E9E2D9] outline-none focus:border-terracotta"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2.5 bg-secondaryDark hover:bg-primaryDark text-white text-xs font-bold rounded-xl transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                      {couponFeedback && (
                        <p
                          className={`text-xs flex items-center gap-1 pt-1 ${
                            couponFeedback.isError ? "text-red-500" : "text-green-600 font-semibold"
                          }`}
                        >
                          {couponFeedback.isError ? <AlertCircle size={12} /> : <Check size={12} />}
                          {couponFeedback.message}
                        </p>
                      )}
                    </form>
                  )}
                </div>

                {/* Breakdown */}
                <div className="space-y-2.5 text-sm text-mutedText">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-primaryDark">${subtotal.toFixed(2)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Estimated Delivery</span>
                    <span>{deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes &amp; Fees (8.25%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-primaryDark pt-4 border-t border-gray-100">
                    <span>Estimated Total</span>
                    <span className="text-terracotta">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  href="/order"
                  className="w-full flex items-center justify-center gap-2 bg-terracotta hover:bg-primaryDark text-white py-4 rounded-full font-bold text-sm transition-all shadow-md active:scale-[0.99]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </Link>

                <p className="text-[11px] text-center text-mutedText">
                  Demo Ordering Platform • No real credit card charges are made
                </p>
              </div>

              {/* Promo Suggestions Card */}
              <div className="bg-warmCream/80 p-5 rounded-2xl border border-[#E9E2D9] text-xs space-y-2">
                <p className="font-bold text-primaryDark uppercase tracking-wider">
                  Available Demo Coupons:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    onClick={() => applyCoupon("SAVORA10")}
                    className="bg-white px-2.5 py-1 rounded-lg border border-[#E9E2D9] hover:border-terracotta font-mono font-bold text-terracotta"
                  >
                    SAVORA10 (-10%)
                  </button>
                  <button
                    onClick={() => applyCoupon("WELCOME20")}
                    className="bg-white px-2.5 py-1 rounded-lg border border-[#E9E2D9] hover:border-terracotta font-mono font-bold text-terracotta"
                  >
                    WELCOME20 (-20%)
                  </button>
                  <button
                    onClick={() => applyCoupon("FREEDEL")}
                    className="bg-white px-2.5 py-1 rounded-lg border border-[#E9E2D9] hover:border-terracotta font-mono font-bold text-terracotta"
                  >
                    FREEDEL (Free Delivery)
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
