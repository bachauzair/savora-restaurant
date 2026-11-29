"use client";

import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { AVAILABLE_COUPONS } from "@/store/cartStore";
import { Coupon } from "@/types";
import { Percent, Plus, Tag, CheckCircle2, XCircle, Trash2 } from "lucide-react";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(AVAILABLE_COUPONS);
  const [newCode, setNewCode] = useState("");
  const [newType, setNewType] = useState<"percentage" | "fixed" | "free_delivery">("percentage");
  const [newValue, setNewValue] = useState("15");
  const [newMinOrder, setNewMinOrder] = useState("25");
  const [newDesc, setNewDesc] = useState("");

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;
    const item: Coupon = {
      code: newCode.trim().toUpperCase(),
      discountType: newType,
      discountValue: parseFloat(newValue) || 0,
      minOrder: parseFloat(newMinOrder) || 0,
      description: newDesc.trim() || `${newCode.toUpperCase()} promo code`,
      isActive: true,
    };
    setCoupons([item, ...coupons]);
    setNewCode("");
    setNewDesc("");
  };

  const toggleCoupon = (code: string) => {
    setCoupons(
      coupons.map((c) => (c.code === code ? { ...c, isActive: !c.isActive } : c))
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primaryDark">Discounts &amp; Promotional Codes</h1>
          <p className="text-xs sm:text-sm text-mutedText mt-1">
            Configure restaurant checkout coupons, percentage sales, and free delivery thresholds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coupons List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coupons.map((coupon) => (
                <div
                  key={coupon.code}
                  className="bg-white p-5 rounded-2xl border border-[#E9E2D9] shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono font-bold text-lg text-terracotta bg-terracotta/10 px-2.5 py-0.5 rounded-lg">
                        {coupon.code}
                      </span>
                      <button
                        onClick={() => toggleCoupon(coupon.code)}
                        className={`text-xs font-semibold flex items-center gap-1 ${
                          coupon.isActive ? "text-green-700" : "text-stone-400"
                        }`}
                      >
                        {coupon.isActive ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                        <span>{coupon.isActive ? "Active" : "Disabled"}</span>
                      </button>
                    </div>

                    <p className="text-xs font-semibold text-primaryDark mt-2">
                      {coupon.description}
                    </p>
                    <p className="text-[11px] text-mutedText mt-1">
                      Minimum Order: ${coupon.minOrder.toFixed(2)}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                    <span className="text-stone-500 font-medium capitalize">
                      {coupon.discountType.replace("_", " ")}
                    </span>
                    <span className="font-bold text-primaryDark">
                      {coupon.discountType === "percentage"
                        ? `${coupon.discountValue}% OFF`
                        : coupon.discountType === "fixed"
                        ? `$${coupon.discountValue} FLAT OFF`
                        : "FREE DELIVERY"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Create Coupon Form */}
          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm h-fit space-y-4">
            <h3 className="font-serif font-bold text-xl text-primaryDark">Create Promo Code</h3>
            <p className="text-xs text-mutedText">
              Customers can apply this coupon code at checkout or within the mini-cart drawer.
            </p>

            <form onSubmit={handleAddCoupon} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-mutedText mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. VIP25"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="w-full text-sm font-mono uppercase px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Discount Type</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as any)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                >
                  <option value="percentage">Percentage (%) Discount</option>
                  <option value="fixed">Fixed Dollar ($) Discount</option>
                  <option value="free_delivery">Free Delivery Waived</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-mutedText mb-1">Value (% or $)</label>
                  <input
                    type="number"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-mutedText mb-1">Min Order ($)</label>
                  <input
                    type="number"
                    value={newMinOrder}
                    onChange={(e) => setNewMinOrder(e.target.value)}
                    className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1">Marketing Description</label>
                <input
                  type="text"
                  placeholder="e.g. 15% off orders over $25"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-xs transition-colors shadow-md flex items-center justify-center gap-1.5"
              >
                <Plus size={16} /> Save Coupon
              </button>
            </form>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
