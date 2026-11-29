import Link from "next/link";
import { Pizza, Coffee, Beef, Soup, Salad, Cake } from "lucide-react";

const categories = [
  { name: "Burgers", icon: <Beef size={32} /> },
  { name: "Pizza", icon: <Pizza size={32} /> },
  { name: "Pasta", icon: <Soup size={32} /> },
  { name: "Salads", icon: <Salad size={32} /> },
  { name: "Desserts", icon: <Cake size={32} /> },
  { name: "Drinks", icon: <Coffee size={32} /> },
];

export default function FeaturedCategories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-serif font-bold text-primaryDark text-center mb-12">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/menu?category=${category.name.toLowerCase()}`}
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-warmCream hover:bg-softBeige transition-all duration-300 group"
            >
              <div className="text-terracotta mb-4 group-hover:scale-110 transition-transform duration-300">
                {category.icon}
              </div>
              <span className="font-semibold text-primaryDark">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
