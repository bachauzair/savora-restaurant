import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCallout() {
  return (
    <section className="px-4 py-20 bg-primaryDark text-white text-center">
      <p className="text-terracotta font-semibold uppercase tracking-[0.2em] text-sm">Your table is waiting</p>
      <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4">Make room for something wonderful.</h2>
      <p className="text-white/70 max-w-xl mx-auto mt-5">A memorable meal is only a few clicks away. Explore the menu and find your new favorite.</p>
      <Link href="/menu" className="inline-flex items-center gap-2 mt-8 px-7 py-4 rounded-full bg-terracotta hover:bg-white hover:text-primaryDark transition-colors font-semibold">Explore the menu <ArrowRight size={18} /></Link>
    </section>
  );
}
