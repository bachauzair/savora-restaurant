import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PlacedOrder, OrderStatus } from '@/types';
import { syncOrderToSupabase, updateOrderStatusInSupabase } from '@/lib/dbService';

interface OrdersState {
  orders: PlacedOrder[];
  placeOrder: (order: Omit<PlacedOrder, 'reference' | 'status' | 'createdAt'>) => PlacedOrder;
  updateStatus: (reference: string, status: OrderStatus, cancellationReason?: string) => void;
  advanceStatus: (reference: string) => void;
  cancelOrder: (reference: string, reason: string) => void;
  getOrder: (reference: string) => PlacedOrder | undefined;
}

export const STATUS_FLOW: OrderStatus[] = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'out_for_delivery',
  'completed',
];

export const STATUS_STEPS: { key: OrderStatus; label: string; desc: string }[] = [
  { key: 'pending', label: 'Order Received', desc: 'We have received your order details.' },
  { key: 'confirmed', label: 'Order Confirmed', desc: 'The kitchen has accepted your ticket.' },
  { key: 'preparing', label: 'In the Kitchen', desc: 'Our chefs are crafting your dishes fresh.' },
  { key: 'ready', label: 'Ready for Pickup / Dispatch', desc: 'Packed and waiting at the counter.' },
  { key: 'out_for_delivery', label: 'Out for Delivery', desc: 'Courier is en route to your location.' },
  { key: 'completed', label: 'Delivered & Enjoyed', desc: 'Order completed. Bon appétit!' },
];

const makeReference = () =>
  'SAV-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Date.now().toString().slice(-4);

const INITIAL_DEMO_ORDERS: PlacedOrder[] = [
  {
    reference: 'SAV-8821-4901',
    customerName: 'Elena Rostova',
    customerEmail: 'elena@example.com',
    customerPhone: '(555) 234-5678',
    orderType: 'delivery',
    address: '742 Evergreen Terrace, Apt 4B, Foodville',
    items: [
      {
        id: '1-single',
        menuItemId: 1,
        name: 'Classic Cheeseburger',
        basePrice: 12.99,
        price: 14.99,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
        customizations: [
          { groupName: 'Patty Option', optionName: 'Single Patty (1/3 lb)', price: 0 },
          { groupName: 'Add-ons', optionName: 'Crispy Smoked Bacon', price: 2.00 },
        ],
        specialInstructions: 'Extra napkins please!',
      },
      {
        id: '11-egg',
        menuItemId: 11,
        name: 'Truffle & Wild Mushroom Fettuccine',
        basePrice: 18.50,
        price: 23.00,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1621996346565-e3d5d62816f1?auto=format&fit=crop&w=800&q=80',
        customizations: [
          { groupName: 'Add Protein', optionName: 'Grilled Herb Chicken Breast', price: 4.50 },
        ],
      },
      {
        id: '28-lemonade',
        menuItemId: 28,
        name: 'Fresh Sicilian Mint Lemonade',
        basePrice: 4.50,
        price: 4.50,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 61.98,
    discount: 6.20,
    couponCode: 'SAVORA10',
    delivery: 0,
    tax: 4.60,
    total: 60.38,
    paymentMethod: 'card',
    paymentStatus: 'paid',
    notes: 'Please buzz code #4412 upon arrival',
    status: 'preparing',
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(), // 12 mins ago
    estimatedMinutes: 35,
  },
  {
    reference: 'SAV-3104-9812',
    customerName: 'Marcus Vance',
    customerEmail: 'marcus.v@example.com',
    customerPhone: '(555) 876-5432',
    orderType: 'pickup',
    items: [
      {
        id: '6-medium-stuffed',
        menuItemId: 6,
        name: 'Artisan Margherita Pizza',
        basePrice: 14.50,
        price: 21.00,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
        customizations: [
          { groupName: 'Size', optionName: 'Medium 12"', price: 3.50 },
          { groupName: 'Crust Style', optionName: 'Garlic Herb Stuffed Crust', price: 3.00 },
        ],
      },
      {
        id: '23-tiramisu',
        menuItemId: 23,
        name: 'Classic Italian Tiramisu',
        basePrice: 8.50,
        price: 8.50,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 29.50,
    discount: 0,
    delivery: 0,
    tax: 2.43,
    total: 31.93,
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    status: 'pending',
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 mins ago
    estimatedMinutes: 20,
  },
  {
    reference: 'SAV-7740-1205',
    customerName: 'Sophia Chen',
    customerEmail: 'sophia.c@example.com',
    customerPhone: '(555) 345-9871',
    orderType: 'delivery',
    address: '120 Oakridge Blvd, Suite 300, Foodville',
    items: [
      {
        id: '30-salmon',
        menuItemId: 30,
        name: 'Pan-Seared Atlantic Salmon',
        basePrice: 24.00,
        price: 24.00,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: '18-caprese',
        menuItemId: 18,
        name: 'Caprese di Bufala',
        basePrice: 12.50,
        price: 12.50,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 60.50,
    discount: 12.10,
    couponCode: 'WELCOME20',
    delivery: 0,
    tax: 3.99,
    total: 52.39,
    paymentMethod: 'card',
    paymentStatus: 'paid',
    status: 'ready',
    createdAt: new Date(Date.now() - 24 * 60 * 1000).toISOString(), // 24 mins ago
    estimatedMinutes: 40,
  },
];

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: INITIAL_DEMO_ORDERS,

      placeOrder: (order) => {
        const placed: PlacedOrder = {
          ...order,
          reference: makeReference(),
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ orders: [placed, ...state.orders] }));
        syncOrderToSupabase(placed);
        return placed;
      },

      updateStatus: (reference, status, cancellationReason) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.reference === reference
              ? {
                  ...order,
                  status,
                  ...(cancellationReason ? { cancellationReason } : {}),
                }
              : order
          ),
        }));
        updateOrderStatusInSupabase(reference, status);
      },

      advanceStatus: (reference) => {
        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.reference !== reference) return order;
            if (order.status === 'cancelled' || order.status === 'completed') return order;
            const index = STATUS_FLOW.indexOf(order.status);
            const next = STATUS_FLOW[Math.min(index + 1, STATUS_FLOW.length - 1)];
            return { ...order, status: next };
          }),
        }));
      },

      cancelOrder: (reference, reason) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.reference === reference
              ? { ...order, status: 'cancelled', cancellationReason: reason }
              : order
          ),
        }));
      },

      getOrder: (reference) => {
        return get().orders.find((o) => o.reference === reference);
      },
    }),
    { name: 'savora-orders-v2' }
  )
);
