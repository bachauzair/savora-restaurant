"use client";

import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { useMenuStore } from "@/store/menuStore";
import { Tags, Plus, CheckCircle2, XCircle, Utensils, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AdminCategoriesPage() {
  const items = useMenuStore((state) => state.items);

  const [categories, setCategories] = useState([
    { id: 1, name: "Burgers", description: "Gourmet burgers on artisan brioche buns", status: "Active" },
    { id: 2, name: "Pizza", description: "Stone-baked Neapolitan sourdough pizzas", status: "Active" },
    { id: 3, name: "Pasta", description: "Handmade fresh egg pastas & slow-simmered sauces", status: "Active" },
    { id: 4, name: "Salads", description: "Seasonal farm greens and Mediterranean dressings", status: "Active" },
    { id: 5, name: "Starters", description: "Crusty bruschettas, calamari & appetizers", status: "Active" },
    { id: 6, name: "Main Courses", description: "Prime dry-aged steaks and wild Atlantic seafood", status: "Active" },
    { id: 7, name: "Desserts", description: "Classic Italian tiramisu & chocolate lava cakes", status: "Active" },
    { id: 8, name: "Drinks", description: "Single-origin espresso, craft sodas & iced teas", status: "Active" },
  ]);

  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setCategories([
      ...categories,
      {
        id: Date.now(),
        name: newCatName.trim(),
        description: newCatDesc.trim() || "Seasonal culinary offerings",
        status: "Active",
      },
    ]);
    setNewCatName("");
    setNewCatDesc("");
  };

  const toggleCategoryStatus = (id: number) => {
    setCategories(
      categories.map((c) =>
        c.id === id ? { ...c, status: c.status === "Active" ? "Inactive" : "Active" } : c
      )
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primaryDark">Category Management</h1>
          <p className="text-xs sm:text-sm text-mutedText mt-1">
            Organize menu sections, storefront category carousels, and kitchen prep stations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Categories Grid */}
          <div className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {categories.map((cat) => {
                const count = items.filter((i) => i.category.toLowerCase() === cat.name.toLowerCase()).length;
                const isActive = cat.status === "Active";

                return (
                  <div
                    key={cat.id}
                    className="bg-white p-5 rounded-2xl border border-[#E9E2D9] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-serif font-bold text-lg text-primaryDark">{cat.name}</h3>
                        <span className="text-xs font-mono font-bold bg-warmCream px-2 py-0.5 rounded-full border border-[#E9E2D9]">
                          {count} dishes
                        </span>
                      </div>
                      <p className="text-xs text-mutedText leading-relaxed mb-4">
                        {cat.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs">
                      <button
                        onClick={() => toggleCategoryStatus(cat.id)}
                        className={`font-semibold flex items-center gap-1 ${
                          isActive ? "text-green-700 hover:text-green-800" : "text-stone-400 hover:text-stone-600"
                        }`}
                      >
                        {isActive ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                        <span>{cat.status}</span>
                      </button>

                      <Link
                        href={`/menu`}
                        className="text-terracotta hover:text-primaryDark font-semibold flex items-center gap-1"
                      >
                        <span>View dishes</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add Category Form */}
          <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm h-fit space-y-4">
            <h3 className="font-serif font-bold text-xl text-primaryDark">Add New Category</h3>
            <p className="text-xs text-mutedText">
              Create a new category for seasonal specials or promotional menus.
            </p>

            <form onSubmit={handleAddCategory} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-mutedText mb-1.5">Category Name *</label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="e.g. Seafood &amp; Raw Bar"
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <div>
                <label className="block font-semibold text-mutedText mb-1.5">Short Description</label>
                <textarea
                  rows={3}
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="A one-sentence description of culinary items in this category..."
                  className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-xs transition-colors shadow-md flex items-center justify-center gap-1.5"
              >
                <Plus size={16} /> Create Category
              </button>
            </form>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
