"use client";

import { useState } from "react";
import { useMenuStore } from "@/store/menuStore";
import { MenuItem } from "@/types";
import { useCartStore } from "@/store/cartStore";
import FoodDetailModal from "@/components/menu/FoodDetailModal";
import { ShoppingBag, Star, Clock, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PopularDishes() {
  const addItem = useCartStore((state) => state.addItem);
  const menuData = useMenuStore((state) => state.items);
  const [activeModalItem, setActiveModalItem] = useState<MenuItem | null>(null);

  // Take the 3 most iconic popular dishes
  const popularDishes = menuData.filter((i) => i.dietary?.includes("Popular")).slice(0, 3);

  return (
    <section className="py-20 bg-warmCream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="uppercase tracking-[0.2em] text-terracotta text-xs font-bold bg-terracotta/10 px-3 py-1 rounded-full">
              Chef Curated
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primaryDark mt-3">
              Most Loved Dishes
            </h2>
            <p className="text-mutedText mt-2 max-w-lg">
              Crafted fresh each day with hand-picked organic produce and slow-simmered sauces.
            </p>
          </div>
          <Link
            href="/menu"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-terracotta font-semibold hover:text-primaryDark transition-colors group"
          >
            <span>View Complete 30-Dish Menu</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popularDishes.map((dish) => (
            <div
              key={dish.id}
              onClick={() => setActiveModalItem(dish)}
              className="bg-white rounded-3xl p-5 shadow-sm border border-[#E9E2D9] hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="relative h-56 rounded-2xl overflow-hidden mb-5 bg-softBeige">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-primaryDark shadow-sm">
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    <span>{dish.rating.toFixed(1)}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Clock size={12} className="text-terracotta" />
                    <span>{dish.prepTime} mins</span>
                  </div>
                </div>

                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif font-bold text-primaryDark group-hover:text-terracotta transition-colors">
                    {dish.name}
                  </h3>
                </div>
                <p className="text-mutedText text-sm line-clamp-2 leading-relaxed mb-4">
                  {dish.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                <div>
                  <span className="text-xs text-mutedText block">Price</span>
                  <span className="text-2xl font-bold text-primaryDark">
                    ${dish.price.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem({ id: dish.id, name: dish.name, price: dish.price, image: dish.image });
                    }}
                    className="p-2.5 rounded-full border border-[#E9E2D9] hover:bg-softBeige text-primaryDark transition-colors"
                    title="Quick add"
                  >
                    <ShoppingBag size={18} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveModalItem(dish);
                    }}
                    className="flex items-center gap-1.5 bg-primaryDark text-white px-4 py-2.5 rounded-full hover:bg-terracotta transition-colors text-xs font-bold shadow-sm"
                  >
                    <Sparkles size={14} /> Customize
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FoodDetailModal
        item={activeModalItem}
        onClose={() => setActiveModalItem(null)}
      />
    </section>
  );
}
