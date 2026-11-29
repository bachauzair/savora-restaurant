import { ChefHat, Leaf, Clock, Users, Award, Sparkles } from "lucide-react";
import Link from "next/link";

export default function AboutSavora() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* High-Resolution Culinary Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[420px] bg-softBeige group">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
              alt="Executive Chef preparing artisanal pasta at Savora"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Floating Experience Badge */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-lg flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-terracotta text-white flex items-center justify-center font-serif font-bold text-xl flex-shrink-0">
                12
              </div>
              <div>
                <p className="font-serif font-bold text-primaryDark text-sm">Years of Culinary Heritage</p>
                <p className="text-xs text-mutedText">Founded in 2014 by Michelin-trained Chef Alessandro Bellini</p>
              </div>
            </div>
          </div>

          {/* Narrative */}
          <div>
            <span className="uppercase tracking-[0.25em] text-terracotta text-xs font-bold bg-terracotta/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Our Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primaryDark mb-6 leading-tight">
              Good Food. Great Moments.
            </h2>
            <p className="text-secondaryDark/80 leading-relaxed text-base mb-6">
              At Savora, we believe dining is an intimate ritual that brings family and friends together. Every morning, our bakers ferment sourdough bases for our stone ovens, our sauciers simmer slow bone broths, and our line chefs prepare pasture-raised meats.
            </p>

            <div className="grid grid-cols-2 gap-5 mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-warmCream text-terracotta">
                  <Leaf size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-primaryDark text-sm">Farm Fresh Produce</h4>
                  <p className="text-xs text-mutedText">100% organic local farms</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-warmCream text-terracotta">
                  <ChefHat size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-primaryDark text-sm">Artisan Master Chefs</h4>
                  <p className="text-xs text-mutedText">Classical European craft</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-warmCream text-terracotta">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-primaryDark text-sm">Rapid Preparation</h4>
                  <p className="text-xs text-mutedText">~20 min average cook time</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-warmCream text-terracotta">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-primaryDark text-sm">Quality Guaranteed</h4>
                  <p className="text-xs text-mutedText">Award-winning recipes</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primaryDark hover:bg-terracotta text-white rounded-full font-bold text-sm transition-all shadow-md"
              >
                <span>Read Full Story</span>
              </Link>
              <Link
                href="/reservations"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-primaryDark text-primaryDark hover:bg-warmCream rounded-full font-bold text-sm transition-colors"
              >
                <span>Reserve a Table</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
