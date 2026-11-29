"use client";

import { useState, useMemo } from "react";
import { useMenuStore } from "@/store/menuStore";
import { MenuItem } from "@/types";
import { useCartStore } from "@/store/cartStore";
import FoodDetailModal from "@/components/menu/FoodDetailModal";
import {
  ShoppingBag,
  Star,
  Clock,
  Flame,
  Search,
  SlidersHorizontal,
  Sparkles,
  Check,
} from "lucide-react";

export default function MenuPage() {
  const addItem = useCartStore((state) => state.addItem);
  const menuData = useMenuStore((state) => state.items);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [dietaryFilter, setDietaryFilter] = useState<string>("All");
  const [activeModalItem, setActiveModalItem] = useState<MenuItem | null>(null);
  const [quickAddedId, setQuickAddedId] = useState<number | null>(null);

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(menuData.map((item) => item.category)))];
  }, []);

  const dietaryOptions = ["All", "Vegetarian", "Chef Special", "Spicy", "Popular"];

  const filteredItems = useMemo(() => {
    return menuData
      .filter((item) => {
        const matchesCategory =
          selectedCategory === "All" || item.category === selectedCategory;
        const matchesQuery =
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.ingredients?.some((ing) =>
            ing.toLowerCase().includes(searchQuery.toLowerCase())
          );
        const matchesDietary =
          dietaryFilter === "All" ||
          (dietaryFilter === "Spicy"
            ? (item.spiceLevel || 0) > 0
            : item.dietary?.includes(dietaryFilter as any));

        return matchesCategory && matchesQuery && matchesDietary;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0; // default order
      });
  }, [selectedCategory, searchQuery, sortBy, dietaryFilter]);

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    setQuickAddedId(item.id);
    setTimeout(() => setQuickAddedId(null), 900);
  };

  return (
    <main className="min-h-screen bg-warmCream py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="uppercase tracking-[0.25em] text-terracotta text-xs font-bold bg-terracotta/10 px-4 py-1.5 rounded-full inline-block mb-3">
            Culinary Craftsmanship
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-primaryDark">
            The Savora Menu
          </h1>
          <p className="mt-4 text-base sm:text-lg text-mutedText">
            Thirty signature dishes prepared with seasonal farm ingredients, artisan cheeses,
            and century-old culinary techniques.
          </p>
        </div>

        {/* Search & Sort Controls Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-sm border border-[#E9E2D9] mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-mutedText"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by dish name, truffle, mozzarella..."
                className="w-full pl-11 pr-4 py-3 bg-warmCream/60 rounded-full text-sm outline-none border border-transparent focus:border-terracotta focus:bg-white transition-all"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <SlidersHorizontal size={16} className="text-mutedText hidden sm:block" />
              <label htmlFor="sort" className="text-xs font-semibold text-mutedText whitespace-nowrap">
                Sort by:
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-warmCream/60 border border-[#E9E2D9] rounded-full px-4 py-2.5 text-xs font-medium text-primaryDark outline-none focus:border-terracotta cursor-pointer"
              >
                <option value="featured">Featured Chef Selection</option>
                <option value="rating">Top Rated (Highest First)</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-2 border-t border-gray-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-primaryDark text-white shadow-sm"
                    : "bg-warmCream/70 text-secondaryDark hover:bg-[#EDE3D5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Dietary Tags Pill Bar */}
          <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
            <span className="text-xs font-medium text-mutedText mr-2 hidden sm:inline">
              Dietary:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {dietaryOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setDietaryFilter(opt)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    dietaryFilter === opt
                      ? "bg-terracotta text-white"
                      : "bg-gray-100 text-mutedText hover:text-primaryDark"
                  }`}
                >
                  {opt === "All" ? "All Diets" : opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex justify-between items-center mb-6 px-1">
          <p className="text-sm text-mutedText">
            Showing <span className="font-bold text-primaryDark">{filteredItems.length}</span> dishes
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
          </p>
          <span className="text-xs text-mutedText italic">Click any dish to customize options</span>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => setActiveModalItem(item)}
              className="group cursor-pointer rounded-3xl bg-white border border-[#E9E2D9] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-56 w-full bg-softBeige overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                {/* Category & Dietary Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-primaryDark/80 text-white backdrop-blur-md">
                    {item.category}
                  </span>
                  {item.dietary?.slice(0, 1).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/90 text-primaryDark backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-primaryDark shadow-sm">
                  <Star size={13} className="fill-amber-400 text-amber-400" />
                  <span>{item.rating.toFixed(1)}</span>
                </div>

                {/* Prep Time */}
                <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 text-[11px] font-medium text-white">
                  <Clock size={12} className="text-terracotta" />
                  <span>{item.prepTime} min</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="font-serif font-bold text-xl text-primaryDark group-hover:text-terracotta transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  <p className="text-sm text-mutedText line-clamp-2 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {/* Dietary & Spice Indicators */}
                  <div className="flex items-center gap-3 text-xs text-mutedText mb-4">
                    {item.spiceLevel !== undefined && item.spiceLevel > 0 && (
                      <span className="flex items-center gap-1 text-red-600 font-medium">
                        <Flame size={13} /> {"🌶️".repeat(item.spiceLevel)}
                      </span>
                    )}
                    {item.calories && (
                      <span className="text-xs text-mutedText">{item.calories} kcal</span>
                    )}
                    {item.customizationGroups && item.customizationGroups.length > 0 && (
                      <span className="text-xs font-semibold text-terracotta bg-terracotta/10 px-2 py-0.5 rounded-full">
                        Customizable
                      </span>
                    )}
                  </div>
                </div>

                {/* Price and Action Buttons */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-mutedText block">Price</span>
                    <span className="text-2xl font-bold text-primaryDark">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, item)}
                      className={`p-2.5 rounded-full border transition-all ${
                        quickAddedId === item.id
                          ? "bg-green-600 text-white border-green-600"
                          : "border-[#E9E2D9] text-primaryDark hover:bg-softBeige"
                      }`}
                      title="Quick add 1 standard item"
                    >
                      {quickAddedId === item.id ? <Check size={18} /> : <ShoppingBag size={18} />}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModalItem(item);
                      }}
                      className="px-4 py-2.5 rounded-full bg-primaryDark hover:bg-terracotta text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shadow-sm"
                    >
                      <Sparkles size={14} />
                      <span>Customize</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-[#E9E2D9] my-12">
            <div className="w-16 h-16 bg-warmCream rounded-full flex items-center justify-center mx-auto mb-4 text-terracotta">
              <Search size={28} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-primaryDark mb-2">
              No dishes found
            </h3>
            <p className="text-mutedText max-w-md mx-auto mb-6">
              We couldn't find any dishes matching "{searchQuery}" with the selected filters. Try
              adjusting your category or keywords.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
                setDietaryFilter("All");
              }}
              className="px-6 py-2.5 rounded-full bg-primaryDark text-white text-sm font-bold hover:bg-terracotta transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Food Detail & Customization Modal */}
      <FoodDetailModal
        item={activeModalItem}
        onClose={() => setActiveModalItem(null)}
      />
    </main>
  );
}
