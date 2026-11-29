"use client";

import Link from "next/link";
import { ShoppingCart, Search, User, Menu, X, ChefHat, ShieldCheck, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useMenuStore } from "@/store/menuStore";
import CartDrawer from "./CartDrawer";
import FoodDetailModal from "./menu/FoodDetailModal";
import { MenuItem } from "@/types";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const items = useCartStore((state) => state.items);
  const itemCount = mounted ? items.reduce((acc, item) => acc + item.quantity, 0) : 0;
  const menuData = useMenuStore((state) => state.items);

  const rawUser = useAuthStore((state) => state.user);
  const user = mounted ? rawUser : null;
  const isAuthenticated = mounted ? Boolean(user) : false;

  const searchResults = searchQuery.trim()
    ? menuData
        .filter(
          (d) =>
            d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            d.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            d.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  return (
    <>
      <nav className="bg-white border-b border-[#E9E2D9] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-3">
              <Link href="/" className="text-3xl font-serif font-bold text-primaryDark tracking-tight">
                Savora
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-7 text-sm text-secondaryDark font-medium">
              <Link href="/" className="hover:text-terracotta transition-colors">
                Home
              </Link>
              <Link href="/menu" className="hover:text-terracotta transition-colors">
                Menu
              </Link>
              <Link href="/offers" className="hover:text-terracotta transition-colors flex items-center gap-1 text-terracotta font-semibold">
                <span>Offers</span>
                <span className="text-[10px] bg-terracotta/10 px-1.5 py-0.2 rounded-full uppercase">Hot</span>
              </Link>
              <Link href="/about" className="hover:text-terracotta transition-colors">
                Our Story
              </Link>
              <Link href="/reservations" className="hover:text-terracotta transition-colors">
                Reservations
              </Link>
              <Link href="/contact" className="hover:text-terracotta transition-colors">
                Contact
              </Link>
            </div>

            {/* Right Controls */}
            <div className="hidden md:flex items-center space-x-5">
              {/* Search Trigger */}
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search food menu"
                className="text-secondaryDark hover:text-terracotta transition-colors p-1.5"
              >
                <Search size={20} />
              </button>

              {/* User Account / Staff Link */}
              <Link
                href={isAuthenticated ? "/account" : "/account/login"}
                className="text-secondaryDark hover:text-terracotta transition-colors p-1.5 flex items-center gap-1.5"
                title={user ? `Signed in as ${user.name}` : "Sign In"}
              >
                <div className="relative">
                  <User size={20} />
                  {isAuthenticated && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-500 ring-2 ring-white" />
                  )}
                </div>
                {user && (
                  <span className="text-xs font-semibold max-w-[90px] truncate hidden xl:inline">
                    {user.name.split(" ")[0]}
                  </span>
                )}
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Open shopping cart"
                className="text-secondaryDark hover:text-terracotta transition-colors relative p-1.5"
              >
                <ShoppingCart size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-terracotta text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>

              {/* Order Online CTA */}
              <Link
                href="/order"
                className="bg-primaryDark text-white px-5 py-2.5 rounded-full hover:bg-terracotta transition-all duration-300 font-bold text-xs uppercase tracking-wider shadow-sm"
              >
                Order Now
              </Link>
            </div>

            {/* Mobile Hamburger & Cart */}
            <div className="md:hidden flex items-center gap-3">
              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Open mobile cart"
                className="text-secondaryDark hover:text-terracotta relative p-1"
              >
                <ShoppingCart size={22} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-terracotta text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle navigation menu"
                className="text-primaryDark p-1"
              >
                {isOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 p-5 space-y-3 shadow-lg">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="block py-2 text-primaryDark font-medium text-sm border-b border-gray-50"
            >
              Home
            </Link>
            <Link
              href="/menu"
              onClick={() => setIsOpen(false)}
              className="block py-2 text-primaryDark font-medium text-sm border-b border-gray-50"
            >
              Menu (30 Dishes)
            </Link>
            <Link
              href="/offers"
              onClick={() => setIsOpen(false)}
              className="block py-2 text-terracotta font-bold text-sm border-b border-gray-50"
            >
              Special Offers &amp; Deals
            </Link>
            <Link
              href="/reservations"
              onClick={() => setIsOpen(false)}
              className="block py-2 text-primaryDark font-medium text-sm border-b border-gray-50"
            >
              Book a Table
            </Link>
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className="block py-2 text-primaryDark font-medium text-sm border-b border-gray-50"
            >
              Our Story &amp; Philosophy
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="block py-2 text-primaryDark font-medium text-sm border-b border-gray-50"
            >
              Contact &amp; Location
            </Link>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <Link
                href={isAuthenticated ? "/account" : "/account/login"}
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold text-secondaryDark flex items-center gap-1.5"
              >
                <User size={15} />
                <span>{isAuthenticated ? `Account (${user?.name})` : "Sign In / Register"}</span>
              </Link>
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold text-terracotta flex items-center gap-1"
              >
                <ShieldCheck size={14} /> Staff Area
              </Link>
            </div>

            <Link
              href="/order"
              onClick={() => setIsOpen(false)}
              className="block w-full py-3 bg-terracotta text-white text-center rounded-full font-bold text-xs uppercase tracking-wider mt-2 shadow-md"
            >
              Order Online Now
            </Link>
          </div>
        )}
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Quick Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-primaryDark/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-[#E9E2D9] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2 flex-1">
                <Search size={18} className="text-terracotta" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search 30 dishes (e.g. burger, pizza, truffle, tiramisu)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm outline-none text-primaryDark placeholder:text-mutedText"
                />
              </div>
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
                className="p-1 text-mutedText hover:text-primaryDark"
              >
                <X size={20} />
              </button>
            </div>

            {/* Live Search Results */}
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {searchResults.length > 0 ? (
                searchResults.map((dish) => (
                  <div
                    key={dish.id}
                    onClick={() => {
                      setSelectedDish(dish);
                      setIsSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="flex items-center justify-between p-3 rounded-2xl hover:bg-warmCream/60 transition-colors cursor-pointer border border-transparent hover:border-[#E9E2D9]"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <p className="font-bold text-primaryDark text-sm">{dish.name}</p>
                        <p className="text-[11px] text-mutedText">{dish.category} • {dish.prepTime} min</p>
                      </div>
                    </div>
                    <span className="font-bold text-terracotta text-sm">
                      ${dish.price.toFixed(2)}
                    </span>
                  </div>
                ))
              ) : searchQuery.trim() ? (
                <p className="text-center py-8 text-xs text-mutedText">
                  No dishes found matching "{searchQuery}".
                </p>
              ) : (
                <div className="py-4 text-center">
                  <p className="text-xs text-mutedText mb-3">Popular Searches:</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {["Truffle", "Cheeseburger", "Margherita", "Salmon", "Tiramisu"].map((q) => (
                      <button
                        key={q}
                        onClick={() => setSearchQuery(q)}
                        className="text-xs font-semibold px-3 py-1 bg-warmCream rounded-full border border-[#E9E2D9] hover:border-terracotta text-secondaryDark"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Food Detail Modal if clicked from Search */}
      <FoodDetailModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </>
  );
}
