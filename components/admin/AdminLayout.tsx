"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import {
  LayoutDashboard,
  ClipboardList,
  ChefHat,
  UtensilsCrossed,
  Tags,
  Calendar,
  Users,
  Percent,
  Truck,
  BarChart3,
  UserCog,
  Settings,
  ExternalLink,
  Menu,
  X,
  Store,
} from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { label: "Overview", href: "/admin", icon: <LayoutDashboard size={18} /> },
    { label: "Orders", href: "/admin/orders", icon: <ClipboardList size={18} /> },
    { label: "Kitchen Display (KDS)", href: "/kitchen", icon: <ChefHat size={18} />, external: true },
    { label: "Menu Management", href: "/admin/menu", icon: <UtensilsCrossed size={18} /> },
    { label: "Categories", href: "/admin/categories", icon: <Tags size={18} /> },
    { label: "Reservations", href: "/admin/reservations", icon: <Calendar size={18} /> },
    { label: "Customers", href: "/admin/customers", icon: <Users size={18} /> },
    { label: "Discounts & Coupons", href: "/admin/coupons", icon: <Percent size={18} /> },
    { label: "Delivery Zones", href: "/admin/delivery", icon: <Truck size={18} /> },
    { label: "Sales Analytics", href: "/admin/analytics", icon: <BarChart3 size={18} /> },
    { label: "Staff Management", href: "/admin/staff", icon: <UserCog size={18} /> },
    { label: "Restaurant Settings", href: "/admin/settings", icon: <Settings size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-[#F6F5F2] flex flex-col md:flex-row text-primaryDark font-sans">
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-primaryDark text-white p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Store size={22} className="text-terracotta" />
          <span className="font-serif font-bold text-lg">Savora Admin</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-white/10"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-primaryDark text-stone-200 transform transition-transform duration-200 ease-in-out md:static md:translate-x-0 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-stone-800 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-serif font-bold text-white">Savora</span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-terracotta text-white px-2 py-0.5 rounded">
                Admin
              </span>
            </div>
            <p className="text-xs text-stone-400 mt-1">Hospitality Management</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-terracotta text-white font-bold shadow-sm"
                    : "text-stone-300 hover:bg-stone-800 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? "text-white" : "text-stone-400"}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.external && <ExternalLink size={12} className="text-stone-500" />}
              </Link>
            );
          })}
        </nav>

        {/* User Card & Live Site Link */}
        <div className="p-4 border-t border-stone-800 bg-stone-950/40 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-stone-800 text-terracotta flex items-center justify-center font-bold text-sm">
              {user?.name?.charAt(0) || "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.name || "Administrator"}</p>
              <p className="text-[11px] text-stone-400 truncate capitalize">{user?.role || "Manager"}</p>
            </div>
          </div>

          <Link
            href="/"
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-stone-800 hover:bg-stone-700 text-[11px] font-medium text-stone-300 transition-colors"
          >
            <span>View Public Storefront</span>
            <ExternalLink size={12} />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <main className="flex-1 p-6 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
