"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useOrdersStore } from "@/store/ordersStore";
import { CheckCircle2, Clock, Copy, Check, ArrowRight, Utensils, Home } from "lucide-react";

function ConfirmationContent() {
  const ref = useSearchParams().get("ref");
  const [mounted, setMounted] = useState(false);
  const orders = useOrdersStore((state) => state.orders);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const order = mounted
    ? orders.find((o) => o.reference === ref)
    : null;

  const handleCopy = () => {
    if (ref) {
      navigator.clipboard.writeText(ref);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <main className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-warmCream flex items-center justify-center">
      <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-[#E9E2D9] max-w-xl w-full text-center">
        {/* Animated Check */}
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 ring-8 ring-green-50/50">
          <CheckCircle2 size={44} />
        </div>

        <span className="uppercase tracking-[0.2em] text-terracotta text-xs font-bold bg-terracotta/10 px-3 py-1 rounded-full">
          Order Confirmed
        </span>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-primaryDark mt-3">
          We're Preparing Your Feast!
        </h1>

        <p className="text-mutedText mt-3 text-sm sm:text-base leading-relaxed">
          Thank you for dining with Savora. Your order has been dispatched directly to the kitchen display line.
        </p>

        {/* Reference Number Box */}
        <div className="my-8 p-5 bg-warmCream/70 rounded-2xl border border-[#E9E2D9] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-left">
            <span className="text-[11px] uppercase tracking-wider text-mutedText font-semibold block">
              Order Reference
            </span>
            <span className="text-lg font-mono font-bold text-primaryDark tracking-wide">
              {ref || "SAV-DEMO-0001"}
            </span>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-xl border border-gray-200 text-xs font-bold text-primaryDark hover:border-terracotta transition-colors shadow-sm"
          >
            {copied ? (
              <>
                <Check size={14} className="text-green-600" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} className="text-mutedText" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Details */}
        {order && (
          <div className="grid grid-cols-2 gap-4 text-left p-4 bg-gray-50 rounded-2xl text-xs mb-8">
            <div>
              <span className="text-mutedText block">Estimated Time</span>
              <span className="font-bold text-primaryDark text-sm flex items-center gap-1 mt-0.5">
                <Clock size={14} className="text-terracotta" /> ~{order.estimatedMinutes} minutes
              </span>
            </div>
            <div>
              <span className="text-mutedText block">Total Paid</span>
              <span className="font-bold text-terracotta text-sm block mt-0.5">
                ${order.total.toFixed(2)}
              </span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href={`/order-tracking?ref=${encodeURIComponent(ref || "")}`}
            className="w-full inline-flex items-center justify-center gap-2 bg-primaryDark hover:bg-terracotta text-white py-4 rounded-full font-bold text-sm transition-all shadow-md"
          >
            <span>Track Order Status Live</span>
            <ArrowRight size={16} />
          </Link>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <Link
              href="/account"
              className="py-3 px-4 rounded-full border border-gray-200 text-xs font-semibold text-primaryDark hover:bg-warmCream flex items-center justify-center gap-1.5 transition-colors"
            >
              <Utensils size={14} /> My Orders
            </Link>
            <Link
              href="/"
              className="py-3 px-4 rounded-full border border-gray-200 text-xs font-semibold text-primaryDark hover:bg-warmCream flex items-center justify-center gap-1.5 transition-colors"
            >
              <Home size={14} /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-warmCream">
          Loading order receipt...
        </div>
      }
    >
      <ConfirmationContent />
    </Suspense>
  );
}
