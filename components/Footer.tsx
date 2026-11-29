"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, CheckCircle2, ShieldCheck, ChefHat, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() && newsletterEmail.includes("@")) {
      setSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-primaryDark text-white pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Philosophy */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="text-3xl font-serif font-bold text-white tracking-tight">
              Savora
            </Link>
            <p className="text-sm text-stone-300 leading-relaxed max-w-sm">
              "Good Food. Great Moments." A complete modern restaurant hospitality platform offering artisan culinary experiences, seamless online ordering, and table reservations.
            </p>

            <div className="space-y-2 text-xs text-stone-400 pt-2">
              <p className="flex items-center gap-2">
                <MapPin size={14} className="text-terracotta" /> 123 Culinary Avenue, Foodville, FC 10101
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-terracotta" /> (555) 010-0123
              </p>
              <p className="flex items-center gap-2">
                <Clock size={14} className="text-terracotta" /> Mon - Sun: 12:00 PM – 11:30 PM
              </p>
            </div>
          </div>

          {/* Column 2: Dining & Menu */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-white mb-4">
              Dining &amp; Menu
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <Link href="/menu" className="hover:text-terracotta transition-colors">
                  Full 30-Dish Menu
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-terracotta transition-colors">
                  Special Offers &amp; Bundles
                </Link>
              </li>
              <li>
                <Link href="/reservations" className="hover:text-terracotta transition-colors">
                  Book a Table
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-terracotta transition-colors">
                  Our Story &amp; Chefs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-terracotta transition-colors">
                  Contact &amp; Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer & Ordering */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-white mb-4">
              Online Ordering
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <Link href="/order" className="hover:text-terracotta transition-colors">
                  Order Online (Delivery / Pickup)
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-terracotta transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link href="/order-tracking" className="hover:text-terracotta transition-colors">
                  Live Order Tracker
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-terracotta transition-colors">
                  Customer Dashboard
                </Link>
              </li>
              <li>
                <Link href="/account/login" className="hover:text-terracotta transition-colors">
                  Sign In / Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Staff Portals & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-white mb-2">
              Staff Portals
            </h4>
            <div className="space-y-2">
              <Link
                href="/kitchen"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-xs text-stone-200 transition-colors"
              >
                <ChefHat size={16} className="text-amber-500" />
                <span>Kitchen Display (KDS)</span>
              </Link>
              <Link
                href="/admin"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-xs text-stone-200 transition-colors"
              >
                <ShieldCheck size={16} className="text-terracotta" />
                <span>Admin Dashboard</span>
              </Link>
            </div>

            <div className="pt-2">
              <h5 className="text-xs font-bold text-white mb-1.5">Chef's Table Newsletter</h5>
              <form onSubmit={handleSubscribe} className="flex gap-1.5">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-stone-900 rounded-lg border border-stone-800 text-white placeholder:text-stone-500 outline-none focus:border-terracotta"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="p-2 bg-terracotta hover:bg-white hover:text-primaryDark text-white rounded-lg transition-colors flex-shrink-0"
                >
                  <Send size={14} />
                </button>
              </form>
              {subscribed && (
                <p className="text-[11px] text-green-400 mt-1 flex items-center gap-1 font-semibold">
                  <CheckCircle2 size={12} /> Subscribed to seasonal tasting invites!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p suppressHydrationWarning>© 2026 Savora Restaurant Group. Crafted as a portfolio demonstration platform by Bemrix Digital.</p>
          <div className="flex gap-4">
            <span className="text-stone-500">Privacy Policy</span>
            <span className="text-stone-500">•</span>
            <span className="text-stone-500">Terms of Dining</span>
            <span className="text-stone-500">•</span>
            <span className="text-stone-500">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
