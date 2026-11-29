import Link from "next/link";
import { ChefHat, Heart, UtensilsCrossed } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="bg-warmCream">
      <section className="bg-primaryDark text-white text-center py-20 px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold">Our Story</h1>
        <p className="mt-4 max-w-2xl mx-auto text-white/70">
          Savora began as a small family kitchen with a simple promise: good food and great moments, served with warmth.
        </p>
      </section>
      <section className="max-w-5xl mx-auto px-4 py-16 grid gap-8 md:grid-cols-3">
        {[
          { icon: <ChefHat className="text-terracotta" size={36} />, title: "Chef-led kitchen", text: "Every dish is designed by our chefs using seasonal, locally sourced produce." },
          { icon: <Heart className="text-terracotta" size={36} />, title: "Made with heart", text: "We cook like we cook for family — generously, honestly, and never cut short." },
          { icon: <UtensilsCrossed className="text-terracotta" size={36} />, title: "A place for moments", text: "From first dates to family dinners, Savora is a table you can always pull up." },
        ].map((card) => (
          <div key={card.title} className="bg-white rounded-2xl p-8 shadow-sm text-center">
            <div className="flex justify-center">{card.icon}</div>
            <h2 className="mt-4 text-xl font-semibold">{card.title}</h2>
            <p className="mt-3 text-mutedText text-sm leading-relaxed">{card.text}</p>
          </div>
        ))}
      </section>
      <section className="max-w-5xl mx-auto px-4 pb-20 text-center">
        <Link href="/reservations" className="inline-block rounded-full bg-terracotta px-8 py-4 font-semibold text-white hover:bg-primaryDark transition-colors">
          Book your table
        </Link>
      </section>
    </main>
  );
}
