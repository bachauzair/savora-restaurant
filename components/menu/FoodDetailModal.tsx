"use client";

import { useState } from "react";
import Image from "next/image";
import { MenuItem, SelectedCustomization } from "@/types";
import { useCartStore } from "@/store/cartStore";
import { X, Clock, Flame, Star, Plus, Minus, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FoodDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export default function FoodDetailModal({ item, onClose }: FoodDetailModalProps) {
  const addCustomItem = useCartStore((state) => state.addCustomItem);
  const [quantity, setQuantity] = useState(1);
  const [singleSelections, setSingleSelections] = useState<Record<string, { optionName: string; price: number }>>({});
  const [multiSelections, setMultiSelections] = useState<Record<string, { optionName: string; price: number }[]>>({});
  const [instructions, setInstructions] = useState("");
  const [addedToast, setAddedToast] = useState(false);

  if (!item) return null;

  // Initialize defaults if single selection exists
  const currentSingle = { ...singleSelections };
  item.customizationGroups?.forEach((group) => {
    if (group.type === "single" && !currentSingle[group.id] && group.options.length > 0) {
      currentSingle[group.id] = { optionName: group.options[0].name, price: group.options[0].price };
    }
  });

  // Calculate unit price including options
  let unitExtra = 0;
  Object.values(currentSingle).forEach((opt) => (unitExtra += opt.price));
  Object.values(multiSelections).forEach((opts) => opts.forEach((opt) => (unitExtra += opt.price)));
  const calculatedUnitPrice = item.price + unitExtra;
  const totalPrice = calculatedUnitPrice * quantity;

  const handleSingleSelect = (groupId: string, optionName: string, price: number) => {
    setSingleSelections((prev) => ({
      ...prev,
      [groupId]: { optionName, price },
    }));
  };

  const handleMultiToggle = (groupId: string, optionName: string, price: number) => {
    setMultiSelections((prev) => {
      const list = prev[groupId] || [];
      const exists = list.some((o) => o.optionName === optionName);
      if (exists) {
        return {
          ...prev,
          [groupId]: list.filter((o) => o.optionName !== optionName),
        };
      } else {
        return {
          ...prev,
          [groupId]: [...list, { optionName, price }],
        };
      }
    });
  };

  const handleAddToCart = () => {
    const selectedList: SelectedCustomization[] = [];

    item.customizationGroups?.forEach((group) => {
      if (group.type === "single") {
        const sel = currentSingle[group.id];
        if (sel) {
          selectedList.push({
            groupName: group.name,
            optionName: sel.optionName,
            price: sel.price,
          });
        }
      } else {
        const list = multiSelections[group.id] || [];
        list.forEach((opt) => {
          selectedList.push({
            groupName: group.name,
            optionName: opt.optionName,
            price: opt.price,
          });
        });
      }
    });

    addCustomItem({
      menuItemId: item.id,
      name: item.name,
      basePrice: item.price,
      price: calculatedUnitPrice,
      quantity,
      image: item.image,
      customizations: selectedList.length > 0 ? selectedList : undefined,
      specialInstructions: instructions.trim() || undefined,
    });

    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
      onClose();
    }, 600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-primaryDark/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header Image */}
          <div className="relative h-64 sm:h-72 w-full bg-softBeige overflow-hidden flex-shrink-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 bg-white/80 hover:bg-white text-primaryDark p-2.5 rounded-full transition-colors backdrop-blur-md shadow-md"
            >
              <X size={20} />
            </button>

            {/* Badges */}
            <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-terracotta text-white shadow-sm">
                  {item.category}
                </span>
                {item.dietary?.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-primaryDark backdrop-blur-md shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                <span className="font-bold">{item.rating.toFixed(1)}</span>
                <span className="text-white/70">({item.reviewsCount || 100}+)</span>
              </div>
            </div>
          </div>

          {/* Content Scrollable */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-primaryDark">
                  {item.name}
                </h2>
                <div className="flex items-center gap-4 mt-2 text-xs text-mutedText">
                  <span className="flex items-center gap-1">
                    <Clock size={14} className="text-terracotta" />
                    {item.prepTime} mins prep
                  </span>
                  {item.calories && (
                    <span className="flex items-center gap-1">
                      <Flame size={14} className="text-amber-500" />
                      {item.calories} kcal
                    </span>
                  )}
                  {item.spiceLevel !== undefined && item.spiceLevel > 0 && (
                    <span className="flex items-center text-red-600 font-medium">
                      {"🌶️".repeat(item.spiceLevel)} {item.spiceLevel === 1 ? "Mild" : item.spiceLevel === 2 ? "Medium" : "Extra Hot"}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-2xl font-bold text-terracotta">
                  ${calculatedUnitPrice.toFixed(2)}
                </div>
                <div className="text-xs text-mutedText">per serving</div>
              </div>
            </div>

            <p className="text-secondaryDark/80 leading-relaxed text-sm sm:text-base">
              {item.description}
            </p>

            {/* Ingredients Chips */}
            {item.ingredients && item.ingredients.length > 0 && (
              <div>
                <h4 className="text-xs uppercase font-semibold text-mutedText tracking-wider mb-2">
                  Key Ingredients
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {item.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="px-2.5 py-1 bg-warmCream text-secondaryDark text-xs rounded-lg border border-[#E9E2D9]"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Customization Groups */}
            {item.customizationGroups?.map((group) => {
              const isSingle = group.type === "single";
              const selectedOptionName = currentSingle[group.id]?.optionName;
              const selectedMultiList = multiSelections[group.id] || [];

              return (
                <div key={group.id} className="border-t border-gray-100 pt-5">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold text-primaryDark text-sm sm:text-base flex items-center gap-2">
                      {group.name}
                      {group.required && (
                        <span className="text-[10px] uppercase font-bold text-terracotta bg-terracotta/10 px-2 py-0.5 rounded">
                          Required
                        </span>
                      )}
                    </h3>
                    <span className="text-xs text-mutedText">
                      {isSingle ? "Choose 1" : "Optional extras"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {group.options.map((option) => {
                      const isSelected = isSingle
                        ? selectedOptionName === option.name
                        : selectedMultiList.some((o) => o.optionName === option.name);

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            isSingle
                              ? handleSingleSelect(group.id, option.name, option.price)
                              : handleMultiToggle(group.id, option.name, option.price)
                          }
                          className={`flex items-center justify-between p-3 rounded-xl border text-left text-sm transition-all ${
                            isSelected
                              ? "border-terracotta bg-terracotta/5 text-primaryDark font-medium ring-1 ring-terracotta"
                              : "border-gray-200 hover:border-gray-300 bg-white text-secondaryDark"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div
                              className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                                isSelected
                                  ? "border-terracotta bg-terracotta text-white"
                                  : "border-gray-300"
                              }`}
                            >
                              {isSelected && <Check size={10} strokeWidth={3} />}
                            </div>
                            <span>{option.name}</span>
                          </div>
                          {option.price > 0 && (
                            <span className="text-xs font-semibold text-terracotta ml-2">
                              +${option.price.toFixed(2)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Special Instructions */}
            <div className="border-t border-gray-100 pt-5">
              <label
                htmlFor="instructions"
                className="block font-semibold text-primaryDark text-sm mb-2"
              >
                Special Instructions
              </label>
              <textarea
                id="instructions"
                rows={2}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="e.g. Extra dressing on the side, sauce light, no onions..."
                className="w-full text-sm rounded-xl border border-gray-200 p-3 outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta"
              />
            </div>
          </div>

          {/* Footer CTA */}
          <div className="border-t border-gray-100 p-4 sm:p-6 bg-warmCream/50 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
            {/* Quantity Selector */}
            <div className="flex items-center border border-[#E9E2D9] rounded-full bg-white p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-2 text-primaryDark hover:text-terracotta rounded-full transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-bold text-primaryDark text-base">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-2 text-primaryDark hover:text-terracotta rounded-full transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Add to Bag Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 bg-primaryDark hover:bg-terracotta text-white py-3.5 px-8 rounded-full font-bold transition-all shadow-md active:scale-[0.99]"
            >
              <Sparkles size={18} />
              <span>{addedToast ? "Added to Order!" : `Add to Order · $${totalPrice.toFixed(2)}`}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
