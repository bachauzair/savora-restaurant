"use client";

import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { useMenuStore } from "@/store/menuStore";
import { MenuItem, DietaryTag } from "@/types";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  Star,
  X,
  Sparkles,
  UtensilsCrossed,
  RotateCcw,
} from "lucide-react";

export default function AdminMenuPage() {
  const { items, addItem, updateItem, toggleAvailability, deleteItem, resetToDefault } = useMenuStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Form State for Add / Edit
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("Burgers");
  const [formPrice, setFormPrice] = useState("14.50");
  const [formDescription, setFormDescription] = useState("");
  const [formImage, setFormImage] = useState("");
  const [formPrepTime, setFormPrepTime] = useState("15");
  const [formDietary, setFormDietary] = useState<DietaryTag[]>([]);

  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];

  const filteredDishes = items.filter((dish) => {
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = categoryFilter === "All" || dish.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const openEditModal = (dish: MenuItem) => {
    setEditingItem(dish);
    setFormName(dish.name);
    setFormCategory(dish.category);
    setFormPrice(dish.price.toString());
    setFormDescription(dish.description);
    setFormImage(dish.image);
    setFormPrepTime(dish.prepTime.toString());
    setFormDietary(dish.dietary || []);
  };

  const openAddModal = () => {
    setIsAddingNew(true);
    setFormName("");
    setFormCategory("Burgers");
    setFormPrice("14.00");
    setFormDescription("");
    setFormImage("https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80");
    setFormPrepTime("15");
    setFormDietary([]);
  };

  const handleSaveDish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPrice) return;

    if (editingItem) {
      updateItem(editingItem.id, {
        name: formName.trim(),
        category: formCategory,
        price: parseFloat(formPrice) || 10,
        description: formDescription.trim(),
        image: formImage.trim() || editingItem.image,
        prepTime: parseInt(formPrepTime) || 15,
        dietary: formDietary,
      });
      setEditingItem(null);
    } else if (isAddingNew) {
      addItem({
        name: formName.trim(),
        category: formCategory,
        price: parseFloat(formPrice) || 10,
        description: formDescription.trim(),
        image:
          formImage.trim() ||
          "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=800&q=80",
        prepTime: parseInt(formPrepTime) || 15,
        rating: 4.8,
        reviewsCount: 1,
        isAvailable: true,
        dietary: formDietary,
      });
      setIsAddingNew(false);
    }
  };

  const toggleDietaryTag = (tag: DietaryTag) => {
    if (formDietary.includes(tag)) {
      setFormDietary(formDietary.filter((t) => t !== tag));
    } else {
      setFormDietary([...formDietary, tag]);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primaryDark">Menu Management</h1>
            <p className="text-xs sm:text-sm text-mutedText mt-1">
              Add new seasonal dishes, update real-time prices, and manage availability.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={resetToDefault}
              className="px-3 py-2 border border-gray-300 rounded-xl text-xs font-semibold text-secondaryDark hover:bg-warmCream transition-colors flex items-center gap-1.5"
              title="Reset sample menu to default 30 dishes"
            >
              <RotateCcw size={13} /> Reset Defaults
            </button>
            <button
              onClick={openAddModal}
              className="px-4 py-2.5 bg-primaryDark hover:bg-terracotta text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Plus size={16} /> Add Food Item
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-3xl border border-[#E9E2D9] shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mutedText" />
            <input
              type="text"
              placeholder="Search dish title, description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-warmCream/60 rounded-full text-xs outline-none border border-transparent focus:border-terracotta"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  categoryFilter === cat
                    ? "bg-primaryDark text-white shadow-sm"
                    : "bg-warmCream text-secondaryDark hover:bg-[#EDE3D5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dishes Table */}
        <div className="bg-white rounded-3xl border border-[#E9E2D9] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-warmCream/60 border-b border-gray-100 text-mutedText uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-4">Dish</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Prep Time</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4">Availability</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredDishes.map((dish) => (
                  <tr key={dish.id} className="hover:bg-warmCream/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                        />
                        <div>
                          <p className="font-bold text-primaryDark text-sm">{dish.name}</p>
                          <p className="text-[11px] text-mutedText max-w-xs truncate">
                            {dish.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full bg-warmCream text-secondaryDark font-medium border border-[#E9E2D9]">
                        {dish.category}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-sm text-primaryDark">
                      ${dish.price.toFixed(2)}
                    </td>
                    <td className="p-4 text-mutedText">
                      <span className="flex items-center gap-1">
                        <Clock size={13} className="text-terracotta" />
                        {dish.prepTime} min
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="flex items-center gap-1 font-bold text-amber-600">
                        <Star size={13} className="fill-amber-400 text-amber-400" />
                        {dish.rating.toFixed(1)}
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => toggleAvailability(dish.id)}
                        className={`px-3 py-1 rounded-full font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 transition-colors ${
                          dish.isAvailable
                            ? "bg-green-100 text-green-800 hover:bg-green-200"
                            : "bg-red-100 text-red-800 hover:bg-red-200"
                        }`}
                      >
                        {dish.isAvailable ? (
                          <>
                            <CheckCircle2 size={12} /> Available
                          </>
                        ) : (
                          <>
                            <XCircle size={12} /> Sold Out (86'd)
                          </>
                        )}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(dish)}
                          className="p-1.5 rounded-lg border border-gray-200 hover:border-terracotta text-secondaryDark transition-colors"
                          title="Edit Dish"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete ${dish.name}?`)) deleteItem(dish.id);
                          }}
                          className="p-1.5 rounded-lg border border-gray-200 hover:border-red-500 hover:text-red-500 text-mutedText transition-colors"
                          title="Delete Dish"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Add or Edit Dish */}
        {(editingItem || isAddingNew) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primaryDark/60 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E9E2D9] max-h-[90vh] overflow-y-auto space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <h3 className="font-serif font-bold text-xl text-primaryDark">
                  {editingItem ? `Edit: ${editingItem.name}` : "Create New Dish"}
                </h3>
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setIsAddingNew(false);
                  }}
                  className="p-2 text-mutedText hover:text-primaryDark rounded-full hover:bg-warmCream"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSaveDish} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-mutedText mb-1">Dish Name *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Black Truffle Risotto"
                    className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-mutedText mb-1">Category *</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                    >
                      {categories.filter((c) => c !== "All").map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-mutedText mb-1">Price ($ USD) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value)}
                      className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-mutedText mb-1">
                      Prep Time (Minutes)
                    </label>
                    <input
                      type="number"
                      value={formPrepTime}
                      onChange={(e) => setFormPrepTime(e.target.value)}
                      className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-mutedText mb-1">Photo Image URL</label>
                    <input
                      type="url"
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-mutedText mb-1">Description *</label>
                  <textarea
                    rows={3}
                    required
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="A brief culinary description of flavors, texture and presentation..."
                    className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                  />
                </div>

                {/* Dietary Tags Checkboxes */}
                <div>
                  <label className="block font-semibold text-mutedText mb-1.5">Dietary Badges</label>
                  <div className="flex flex-wrap gap-2">
                    {(["Vegetarian", "Vegan", "Gluten-Free", "Chef Special", "Popular"] as DietaryTag[]).map(
                      (tag) => {
                        const isSelected = formDietary.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleDietaryTag(tag)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                              isSelected
                                ? "bg-terracotta text-white border-terracotta shadow-sm"
                                : "bg-warmCream text-secondaryDark border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-xs transition-colors shadow-md"
                  >
                    {editingItem ? "Save Changes" : "Publish to Menu"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(null);
                      setIsAddingNew(false);
                    }}
                    className="px-6 py-3 rounded-full border border-gray-300 font-semibold text-xs hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
