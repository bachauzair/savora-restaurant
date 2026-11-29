"use client";

import { useState } from "react";
import { Tag, Check, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

const offers = [
  {
    id: "bundle-family-home",
    title: "Family Italian Feast",
    description: "Feeds 4-5 people. 2 artisanal sourdough pizzas, 1 slow-braised Bolognese rigatoni, and 2 classic tiramisus.",
    price: 48.00,
    originalPrice: "$62.50",
    badge: "Most Popular",
    items: [
      { menuItemId: 6, name: "Margherita Pizza (Large)", basePrice: 21.50, price: 21.50, quantity: 1 },
      { menuItemId: 7, name: "Pepperoni Passion Pizza (Large)", basePrice: 23.50, price: 23.50, quantity: 1 },
      { menuItemId: 12, name: "Bolognese Rigatoni", basePrice: 16.50, price: 16.50, quantity: 1 },
    ],
  },
  {
    id: "bundle-burger-home",
    title: "Smokehouse Burger Combo",
    description: "Flame-grilled Bacon BBQ Burger served with garlic-herb fries and a freshly squeezed Sicilian Mint Lemonade.",
    price: 18.50,
    originalPrice: "$23.50",
    badge: "Lunch & Dinner",
    items: [
      { menuItemId: 2, name: "Bacon BBQ Smokehouse Burger", basePrice: 14.50, price: 14.50, quantity: 1 },
      { menuItemId: 28, name: "Fresh Sicilian Mint Lemonade", basePrice: 4.50, price: 4.50, quantity: 1 },
    ],
  },
];

export default function SpecialOffers() {
  const addCustomItem = useCartStore((state) => state.addCustomItem);
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAddBundle = (offer: typeof offers[0]) => {
    offer.items.forEach((item) => {
      addCustomItem({
        menuItemId: item.menuItemId,
        name: `${item.name} [${offer.title}]`,
        basePrice: item.basePrice,
        price: item.price,
        quantity: item.quantity,
      });
    });
    setAddedId(offer.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <section className="py-24 bg-warmCream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="uppercase tracking-[0.2em] text-terracotta text-xs font-bold bg-terracotta/10 px-3 py-1 rounded-full">
              Special Deals
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primaryDark mt-3">
              Promotional Meal Packages
            </h2>
            <p className="text-mutedText mt-2 max-w-lg">
              Enjoy handcrafted multi-course combos at specially reduced package pricing.
            </p>
          </div>
          <Link
            href="/offers"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-terracotta font-semibold hover:text-primaryDark transition-colors"
          >
            <span>View All Deals &amp; Coupons</span>
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white p-8 rounded-3xl border border-[#E9E2D9] shadow-sm flex flex-col justify-between hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5 text-terracotta">
                    <Tag size={16} />
                    <span className="font-bold uppercase tracking-wider text-xs">
                      {offer.badge}
                    </span>
                  </div>
                  <span className="text-xs text-mutedText line-through">
                    {offer.originalPrice}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-primaryDark mb-2">
                  {offer.title}
                </h3>
                <p className="text-mutedText text-sm leading-relaxed mb-6">
                  {offer.description}
                </p>
              </div>

              <div className="pt-5 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-mutedText block">Package Total</span>
                  <span className="text-3xl font-bold text-primaryDark">
                    ${offer.price.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => handleAddBundle(offer)}
                  className="inline-flex items-center gap-2 bg-primaryDark hover:bg-terracotta text-white px-6 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-[0.98]"
                >
                  {addedId === offer.id ? (
                    <>
                      <Check size={16} />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
