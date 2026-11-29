"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, Check, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const {
    items,
    appliedCoupon,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    getTotals,
  } = useCartStore();

  const [couponCode, setCouponCode] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{ isError: boolean; message: string } | null>(null);

  const { subtotal, discountAmount, deliveryFee, tax, total } = getTotals();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = applyCoupon(couponCode);
    setCouponFeedback({
      isError: !res.success,
      message: res.message,
    });
    if (res.success) {
      setCouponCode("");
    }
    setTimeout(() => setCouponFeedback(null), 4000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primaryDark/60 backdrop-blur-sm z-[90]"
          />

          {/* Drawer Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[100] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-primaryDark text-white">
              <div className="flex items-center gap-2">
                <ShoppingBag size={22} className="text-terracotta" />
                <h2 className="text-lg font-serif font-bold">Your Food Bag</h2>
                <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full font-sans">
                  {items.reduce((s, i) => s + i.quantity, 0)} items
                </span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close cart drawer"
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/80 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <div className="w-20 h-20 bg-warmCream rounded-full flex items-center justify-center mb-4 text-terracotta/40">
                    <ShoppingBag size={36} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-primaryDark">Your bag is empty</h3>
                  <p className="text-mutedText text-sm mt-2 max-w-xs">
                    Explore our menu to discover fresh handmade pizzas, artisan pastas, and gourmet burgers.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-6 py-3 bg-terracotta hover:bg-primaryDark text-white rounded-full text-xs font-bold transition-all shadow-md"
                  >
                    Browse Our Menu
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 bg-warmCream/40 p-3.5 rounded-2xl border border-[#E9E2D9] relative"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                      />
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-semibold text-primaryDark text-sm truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-mutedText hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {/* Customizations display */}
                      {item.customizations && item.customizations.length > 0 && (
                        <div className="mt-1 space-y-0.5">
                          {item.customizations.map((c, idx) => (
                            <p key={idx} className="text-[11px] text-mutedText leading-tight">
                              • <span className="font-medium text-secondaryDark">{c.optionName}</span>
                              {c.price > 0 && ` (+$${c.price.toFixed(2)})`}
                            </p>
                          ))}
                        </div>
                      )}

                      {item.specialInstructions && (
                        <p className="text-[11px] text-terracotta italic mt-1 truncate">
                          Note: "{item.specialInstructions}"
                        </p>
                      )}

                      <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-200/60">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-gray-300 rounded-full bg-white px-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-mutedText hover:text-terracotta"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-primaryDark">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-mutedText hover:text-terracotta"
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <span className="font-bold text-sm text-primaryDark">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {items.length > 0 && (
              <div className="p-5 border-t border-gray-100 bg-white space-y-3 flex-shrink-0">
                {/* Coupon Input Form */}
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-green-50 border border-green-200 p-2.5 rounded-xl text-xs text-green-800">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Tag size={14} className="text-green-600" />
                      <span>{appliedCoupon.code} applied ({appliedCoupon.description})</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-red-500 hover:text-red-700 font-bold ml-2 underline text-[11px]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon: SAVORA10, WELCOME20"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 uppercase text-xs px-3 py-2 bg-warmCream rounded-xl border border-[#E9E2D9] outline-none focus:border-terracotta"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-secondaryDark hover:bg-primaryDark text-white text-xs font-bold rounded-xl transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponFeedback && (
                  <p
                    className={`text-[11px] flex items-center gap-1 ${
                      couponFeedback.isError ? "text-red-500" : "text-green-600 font-semibold"
                    }`}
                  >
                    {couponFeedback.isError ? <AlertCircle size={12} /> : <Check size={12} />}
                    {couponFeedback.message}
                  </p>
                )}

                {/* Totals Breakdown */}
                <div className="space-y-1.5 text-xs text-mutedText pt-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium text-primaryDark">${subtotal.toFixed(2)}</span>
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
                    <span>Tax (8.25%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-primaryDark pt-2 border-t border-gray-100">
                    <span>Total</span>
                    <span className="text-terracotta">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Link
                    href="/cart"
                    onClick={onClose}
                    className="py-3 text-center border border-primaryDark text-primaryDark hover:bg-warmCream rounded-full text-xs font-bold transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/order"
                    onClick={onClose}
                    className="py-3 text-center bg-terracotta hover:bg-primaryDark text-white rounded-full text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    <span>Checkout</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
