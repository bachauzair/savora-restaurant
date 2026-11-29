"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { Lock, Mail, User, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const register = useAuthStore((state) => state.register);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      return setError("Please fill in all required fields.");
    }
    const res = await register(name.trim(), email.trim(), phone.trim(), password);
    if (res.success) {
      router.push("/account");
    }
  };

  return (
    <main className="min-h-screen bg-warmCream py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="font-serif text-4xl font-bold text-primaryDark">
            Savora
          </Link>
          <h1 className="text-2xl font-serif font-bold text-primaryDark mt-4">
            Create an Account
          </h1>
          <p className="text-mutedText text-sm mt-1">
            Join Savora for faster checkout, personalized reordering and reservation perks.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-6">
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-mutedText mb-1.5">Full Name *</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mutedText" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Rostova"
                  className="w-full text-sm pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-mutedText mb-1.5">Email Address *</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mutedText" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@example.com"
                  className="w-full text-sm pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-mutedText mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mutedText" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 234-5678"
                  className="w-full text-sm pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-mutedText mb-1.5">Password *</label>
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
              className="w-full py-3.5 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Register Account</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="text-xs text-center text-mutedText pt-2">
            Already have an account?{" "}
            <Link href="/account/login" className="text-terracotta font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
