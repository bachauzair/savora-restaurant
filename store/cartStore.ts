import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, SelectedCustomization, Coupon } from '@/types';

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: 'SAVORA10',
    discountType: 'percentage',
    discountValue: 10,
    minOrder: 20,
    description: '10% off your entire meal (orders over $20)',
    isActive: true,
  },
  {
    code: 'WELCOME20',
    discountType: 'percentage',
    discountValue: 20,
    minOrder: 30,
    description: '20% off for first-time customers (orders over $30)',
    isActive: true,
  },
  {
    code: 'FREEDEL',
    discountType: 'free_delivery',
    discountValue: 0,
    minOrder: 15,
    description: 'Free home delivery on orders over $15',
    isActive: true,
  },
  {
    code: 'TASTE5',
    discountType: 'fixed',
    discountValue: 5,
    minOrder: 25,
    description: '$5 flat discount on orders over $25',
    isActive: true,
  },
];

interface CartState {
  items: CartItem[];
  appliedCoupon: Coupon | null;
  // Legacy or simple add
  addItem: (item: { id: number | string; name: string; price: number; image?: string }) => void;
  // Rich customization add
  addCustomItem: (item: {
    menuItemId: number;
    name: string;
    basePrice: number;
    price: number;
    quantity: number;
    image?: string;
    customizations?: SelectedCustomization[];
    specialInstructions?: string;
  }) => void;
  removeItem: (id: string | number) => void;
  updateQuantity: (id: string | number, quantity: number) => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  clearCart: () => void;
  // Computed helpers
  getTotals: () => {
    subtotal: number;
    discountAmount: number;
    deliveryFee: number;
    tax: number;
    total: number;
  };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: null,

      addItem: (item) => {
        const idStr = String(item.id);
        set((state) => {
          const existing = state.items.find((entry) => entry.id === idStr);
          if (existing) {
            return {
              items: state.items.map((entry) =>
                entry.id === idStr ? { ...entry, quantity: entry.quantity + 1 } : entry
              ),
            };
          }
          const newItem: CartItem = {
            id: idStr,
            menuItemId: typeof item.id === 'number' ? item.id : 0,
            name: item.name,
            basePrice: item.price,
            price: item.price,
            quantity: 1,
            image: item.image,
          };
          return { items: [...state.items, newItem] };
        });
      },

      addCustomItem: (item) => {
        // Create a unique hash for item configuration
        const customKey = item.customizations
          ? item.customizations.map((c) => `${c.groupName}:${c.optionName}`).sort().join('|')
          : '';
        const idStr = `${item.menuItemId}-${customKey}-${item.specialInstructions?.trim() || ''}`;

        set((state) => {
          const existing = state.items.find((entry) => entry.id === idStr);
          if (existing) {
            return {
              items: state.items.map((entry) =>
                entry.id === idStr
                  ? { ...entry, quantity: entry.quantity + item.quantity }
                  : entry
              ),
            };
          }
          const newItem: CartItem = {
            id: idStr,
            menuItemId: item.menuItemId,
            name: item.name,
            basePrice: item.basePrice,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
            customizations: item.customizations,
            specialInstructions: item.specialInstructions,
          };
          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (id) => {
        const idStr = String(id);
        set((state) => ({
          items: state.items.filter((entry) => entry.id !== idStr),
        }));
      },

      updateQuantity: (id, quantity) => {
        const idStr = String(id);
        if (quantity <= 0) {
          get().removeItem(idStr);
          return;
        }
        set((state) => ({
          items: state.items.map((entry) =>
            entry.id === idStr ? { ...entry, quantity: Math.max(1, Math.floor(quantity)) } : entry
          ),
        }));
      },

      applyCoupon: (code) => {
        const clean = code.trim().toUpperCase();
        const found = AVAILABLE_COUPONS.find((c) => c.code === clean && c.isActive);
        if (!found) {
          return { success: false, message: 'Invalid or expired coupon code.' };
        }

        const subtotal = get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        if (subtotal < found.minOrder) {
          return {
            success: false,
            message: `Coupon ${found.code} requires a minimum order of $${found.minOrder.toFixed(2)}.`,
          };
        }

        set({ appliedCoupon: found });
        return { success: true, message: `Coupon applied: ${found.description}` };
      },

      removeCoupon: () => set({ appliedCoupon: null }),

      clearCart: () => set({ items: [], appliedCoupon: null }),

      getTotals: () => {
        const { items, appliedCoupon } = get();
        const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

        let discountAmount = 0;
        let isFreeDelivery = false;

        if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
          if (appliedCoupon.discountType === 'percentage') {
            discountAmount = (subtotal * appliedCoupon.discountValue) / 100;
          } else if (appliedCoupon.discountType === 'fixed') {
            discountAmount = Math.min(subtotal, appliedCoupon.discountValue);
          } else if (appliedCoupon.discountType === 'free_delivery') {
            isFreeDelivery = true;
          }
        }

        const discountedSubtotal = Math.max(0, subtotal - discountAmount);
        const deliveryFee = subtotal === 0 || isFreeDelivery || subtotal >= 40 ? 0 : 4.50;
        const tax = discountedSubtotal * 0.0825; // 8.25% sales tax
        const total = discountedSubtotal + deliveryFee + tax;

        return {
          subtotal,
          discountAmount,
          deliveryFee,
          tax,
          total,
        };
      },
    }),
    { name: 'savora-cart' }
  )
);
