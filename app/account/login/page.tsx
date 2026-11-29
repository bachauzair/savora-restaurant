"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore, DEMO_USERS } from "@/store/authStore";
import { Lock, Mail, ArrowRight, ShieldCheck, UserCheck, ChefHat, User } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { login, loginAsDemo } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      return setError("Please enter your email and password.");
    }
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.success) {
      if (email.toLowerCase().includes("admin")) {
        router.push("/admin");
      } else if (email.toLowerCase().includes("chef") || email.toLowerCase().includes("kitchen")) {
        router.push("/kitchen");
      } else {
        router.push("/account");
      }
    } else {
      setError(res.message || "Invalid credentials.");
    }
  };

  const handleQuickDemo = (role: "admin" | "kitchen" | "customer") => {
    loginAsDemo(role);
    if (role === "admin") router.push("/admin");
    else if (role === "kitchen") router.push("/kitchen");
    else router.push("/account");
  };

  return (
    <main className="min-h-screen bg-warmCream py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="font-serif text-4xl font-bold text-primaryDark">
            Savora
          </Link>
          <p className="text-mutedText text-sm mt-2">
            Sign in to manage your orders, reservations &amp; dining rewards
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white p-8 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-mutedText mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mutedText" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full text-sm pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-mutedText mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mutedText" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full text-sm pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>
            </div>

            {error && <p className="text-xs text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>{loading ? "Signing in..." : "Sign In"}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Quick Demo Login Preset Buttons */}
          <div className="pt-6 border-t border-gray-100">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-mutedText text-center mb-3">
              1-Click Demo Login Roles
            </span>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleQuickDemo("customer")}
                className="w-full flex items-center justify-between p-2.5 rounded-xl border border-gray-200 hover:border-terracotta bg-warmCream/30 text-xs text-left transition-colors"
              >
                <div className="flex items-center gap-2">
                  <User size={15} className="text-terracotta" />
                  <div>
                    <span className="font-bold text-primaryDark block">Demo Customer</span>
                    <span className="text-[10px] text-mutedText">Elena Rostova (Order History, Addresses)</span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-terracotta">Login &rarr;</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo("kitchen")}
                className="w-full flex items-center justify-between p-2.5 rounded-xl border border-gray-200 hover:border-terracotta bg-warmCream/30 text-xs text-left transition-colors"
              >
                <div className="flex items-center gap-2">
                  <ChefHat size={15} className="text-terracotta" />
                  <div>
                    <span className="font-bold text-primaryDark block">Kitchen Staff (KDS)</span>
                    <span className="text-[10px] text-mutedText">Chef Marco (Live Ticket Line)</span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-terracotta">Login &rarr;</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo("admin")}
                className="w-full flex items-center justify-between p-2.5 rounded-xl border border-gray-200 hover:border-terracotta bg-warmCream/30 text-xs text-left transition-colors"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck size={15} className="text-terracotta" />
                  <div>
                    <span className="font-bold text-primaryDark block">Restaurant Admin</span>
                    <span className="text-[10px] text-mutedText">Full SaaS Dashboard, Analytics, Menu</span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-terracotta">Login &rarr;</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-center text-mutedText pt-2">
            Don't have an account yet?{" "}
            <Link href="/account/register" className="text-terracotta font-bold hover:underline">
              Register now
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
