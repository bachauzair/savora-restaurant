import Link from "next/link";
import { ArrowRight, Star, Clock, ChefHat, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] w-full flex items-center justify-center overflow-hidden bg-[#171717]">
      {/* Background Image with Controlled Editorial Lighting */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center scale-105 transform animate-in fade-in duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2000&q=85')`,
          }}
        />
        {/* Multi-layered cinematic vignette & contrast overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/80 to-[#171717]/60" />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto py-20">
        {/* Promotional Tag */}
        <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-[#C76B45] text-white text-xs sm:text-sm font-bold tracking-wider uppercase mb-6 shadow-xl border border-white/20">
          <Sparkles size={14} className="text-amber-200" />
          <span>Award-Winning Modern Cuisine</span>
        </div>

        {/* Main Headline with High Contrast */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 tracking-tight leading-[1.08] drop-shadow-2xl">
          Taste Something <br className="hidden sm:inline" />
          <span className="italic font-serif font-normal text-amber-200">Extraordinary.</span>
        </h1>

        {/* Subtitle with High Readability */}
        <p className="text-base sm:text-lg md:text-xl text-[#FAF6EF] mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md font-light">
          From stone-baked Neapolitan sourdough pizzas and hand-rolled egg pastas to 28-day dry-aged steaks. Experience the true art of flavor at Savora.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link
            href="/menu"
            className="w-full sm:w-auto px-9 py-4 bg-[#C76B45] hover:bg-[#a85330] text-white rounded-full font-bold text-sm tracking-wide uppercase transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Explore 30-Dish Menu</span>
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/order"
            className="w-full sm:w-auto px-9 py-4 bg-white/10 hover:bg-white text-white hover:text-[#171717] border border-white/40 hover:border-white rounded-full font-bold text-sm tracking-wide uppercase backdrop-blur-md transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            Order Online Now
          </Link>

          <Link
            href="/reservations"
            className="w-full sm:w-auto px-7 py-4 bg-transparent hover:bg-white/10 text-white/90 hover:text-white border border-white/20 rounded-full font-semibold text-xs tracking-wider uppercase transition-all duration-300"
          >
            Book a Table
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-white/90 text-xs sm:text-sm font-medium">
          <div className="flex items-center justify-center gap-2">
            <div className="p-1.5 rounded-full bg-amber-400/20 text-amber-400">
              <Star size={16} className="fill-amber-400" />
            </div>
            <span>4.9 / 5 Rating (1,200+ Diners)</span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="p-1.5 rounded-full bg-[#C76B45]/30 text-[#C76B45]">
              <Clock size={16} />
            </div>
            <span>~20 Min Fast Kitchen Prep</span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="p-1.5 rounded-full bg-emerald-400/20 text-emerald-400">
              <ChefHat size={16} />
            </div>
            <span>Michelin-Trained Chefs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
