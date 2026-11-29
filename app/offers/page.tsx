"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { Tag, Sparkles, Check, ArrowRight, ShoppingBag, Copy } from "lucide-react";

export default function OffersPage() {
  const addCustomItem = useCartStore((state) => state.addCustomItem);
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [addedOffer, setAddedOffer] = useState<string | null>(null);

  const bundleOffers = [
    {
      id: "bundle-family",
      title: "Family Italian Feast",
      badge: "Feeds 4 to 5",
      price: 48.00,
      originalPrice: 62.50,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
      description: "Includes 1 Large Margherita Pizza, 1 Pepperoni Passion Pizza, 1 Slow-Braised Bolognese Rigatoni, and 2 Classic Tiramisus.",
      items: [
        { menuItemId: 6, name: "Family Margherita Pizza (Large)", basePrice: 21.50, price: 21.50, quantity: 1 },
        { menuItemId: 7, name: "Pepperoni Passion Pizza (Large)", basePrice: 23.50, price: 23.50, quantity: 1 },
        { menuItemId: 12, name: "Slow-Braised Bolognese Rigatoni", basePrice: 16.50, price: 16.50, quantity: 1 },
        { menuItemId: 23, name: "Classic Italian Tiramisu", basePrice: 8.50, price: 8.50, quantity: 2 },
      ],
    },
    {
      id: "bundle-burger-combo",
      title: "Smokehouse Burger & Truffle Fries Combo",
      badge: "Best Seller",
      price: 18.50,
      originalPrice: 23.50,
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80",
      description: "Bacon BBQ Smokehouse Burger served with hot garlic-parmesan fries and a Fresh Sicilian Mint Lemonade.",
      items: [
        { menuItemId: 2, name: "Bacon BBQ Smokehouse Burger", basePrice: 14.50, price: 14.50, quantity: 1 },
        { menuItemId: 28, name: "Fresh Sicilian Mint Lemonade", basePrice: 4.50, price: 4.50, quantity: 1 },
      ],
    },
    {
      id: "bundle-date-night",
      title: "Candlelight Date Night for Two",
      badge: "Chef's Special",
      price: 54.00,
      originalPrice: 68.00,
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
      description: "Artisanal Heirloom Bruschetta to start, 2 Pan-Seared Atlantic Salmon entrees, and 1 Molten Belgian Chocolate Lava Cake.",
      items: [
        { menuItemId: 20, name: "Artisanal Heirloom Bruschetta", basePrice: 9.50, price: 9.50, quantity: 1 },
        { menuItemId: 30, name: "Pan-Seared Atlantic Salmon", basePrice: 24.00, price: 24.00, quantity: 2 },
        { menuItemId: 24, name: "Molten Belgian Chocolate Lava Cake", basePrice: 9.50, price: 9.50, quantity: 1 },
      ],
    },
  ];

  const handleAddBundle = (bundle: typeof bundleOffers[0]) => {
    bundle.items.forEach((dish) => {
      addCustomItem({
        menuItemId: dish.menuItemId,
        name: `${dish.name} [${bundle.title}]`,
        basePrice: dish.basePrice,
        price: dish.price,
        quantity: dish.quantity,
      });
    });
    setAddedOffer(bundle.id);
    setTimeout(() => setAddedOffer(null), 2000);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    applyCoupon(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <main className="min-h-screen bg-warmCream py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="uppercase tracking-[0.25em] text-terracotta text-xs font-bold bg-terracotta/10 px-4 py-1.5 rounded-full inline-block mb-3">
            Limited Time Offers
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primaryDark">
            Special Deals &amp; Meal Bundles
          </h1>
          <p className="mt-3 text-sm sm:text-base text-mutedText">
            Curated dining packages designed for sharing, celebrations, and unbeatable culinary value.
          </p>
        </div>

        {/* Promo Codes Highlight Bar */}
        <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-terracotta/10 text-terracotta rounded-2xl">
                <Tag size={24} />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-primaryDark">
                  Exclusive Online Promo Coupons
                </h3>
                <p className="text-xs text-mutedText">
                  Click any code to automatically apply it to your cart!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {[
                { code: "SAVORA10", desc: "10% Off" },
                { code: "WELCOME20", desc: "20% Off" },
                { code: "FREEDEL", desc: "Free Delivery" },
              ].map((promo) => (
                <button
                  key={promo.code}
                  onClick={() => copyCode(promo.code)}
                  className="px-4 py-2 rounded-xl bg-warmCream hover:bg-terracotta/10 border border-[#E9E2D9] text-xs font-mono font-bold text-primaryDark hover:text-terracotta transition-colors flex items-center gap-2"
                >
                  <span>{promo.code}</span>
                  <span className="text-[10px] text-mutedText font-sans">({promo.desc})</span>
                  {copiedCode === promo.code ? (
                    <Check size={12} className="text-green-600" />
                  ) : (
                    <Copy size={12} className="text-stone-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bundles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bundleOffers.map((bundle) => (
            <div
              key={bundle.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E9E2D9] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full bg-softBeige">
                  <img
                    src={bundle.image}
                    alt={bundle.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-terracotta text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {bundle.badge}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-primaryDark">
                      ${bundle.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-mutedText line-through">
                      ${bundle.originalPrice.toFixed(2)}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-primaryDark">
                    {bundle.title}
                  </h3>

                  <p className="text-xs text-mutedText leading-relaxed">
                    {bundle.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => handleAddBundle(bundle)}
                  className="w-full py-3.5 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  {addedOffer === bundle.id ? (
                    <>
                      <Check size={16} /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} /> Add Bundle to Bag
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
