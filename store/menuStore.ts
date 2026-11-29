import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MenuItem } from '@/types';
import { menuData as initialData } from '@/lib/menu-data';

interface MenuState {
  items: MenuItem[];
  addItem: (item: Omit<MenuItem, 'id'>) => MenuItem;
  updateItem: (id: number, data: Partial<MenuItem>) => void;
  toggleAvailability: (id: number) => void;
  deleteItem: (id: number) => void;
  resetToDefault: () => void;
}

export const useMenuStore = create<MenuState>()(
  persist(
    (set, get) => ({
      items: initialData,

      addItem: (itemData) => {
        const nextId = Math.max(0, ...get().items.map((i) => i.id)) + 1;
        const newItem: MenuItem = {
          ...itemData,
          id: nextId,
        };
        set((state) => ({ items: [newItem, ...state.items] }));
        return newItem;
      },

      updateItem: (id, data) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        }));
      },

      toggleAvailability: (id) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, isAvailable: !item.isAvailable } : item
          ),
        }));
      },

      deleteItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },

      resetToDefault: () => {
        set({ items: initialData });
      },
    }),
    { name: 'savora-menu-v2' }
  )
);
