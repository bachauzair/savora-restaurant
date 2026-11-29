import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, UserRole } from '@/types';

export const DEMO_USERS: Record<string, UserProfile> = {
  admin: {
    id: 'usr-admin-01',
    name: 'Chef Alessandro Bellini',
    email: 'admin@savora.com',
    phone: '(555) 019-8800',
    role: 'admin',
    savedAddresses: ['123 Culinary Avenue, Foodville'],
    createdAt: '2024-01-01T00:00:00Z',
  },
  kitchen: {
    id: 'usr-kitchen-01',
    name: 'Head Chef Marco Rossi',
    email: 'chef@savora.com',
    phone: '(555) 019-8822',
    role: 'kitchen',
    savedAddresses: ['Kitchen Line Station 1'],
    createdAt: '2024-01-15T00:00:00Z',
  },
  customer: {
    id: 'usr-customer-01',
    name: 'Elena Rostova',
    email: 'elena@example.com',
    phone: '(555) 234-5678',
    role: 'customer',
    savedAddresses: [
      '742 Evergreen Terrace, Apt 4B, Foodville',
      'Bemrix Tech Center, Tower 2, Level 8',
    ],
    createdAt: '2024-02-10T00:00:00Z',
  },
};

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  loginAsDemo: (role: UserRole) => void;
  register: (name: string, email: string, phone: string, pass: string) => Promise<{ success: boolean }>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  addAddress: (address: string) => void;
  removeAddress: (index: number) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: DEMO_USERS.customer, // Pre-authenticated as demo customer for pleasant out-of-the-box experience
      isAuthenticated: true,

      login: async (email, _pass) => {
        const clean = email.toLowerCase().trim();
        if (clean.includes('admin')) {
          set({ user: DEMO_USERS.admin, isAuthenticated: true });
          return { success: true };
        }
        if (clean.includes('chef') || clean.includes('kitchen')) {
          set({ user: DEMO_USERS.kitchen, isAuthenticated: true });
          return { success: true };
        }
        // General customer
        set({
          user: {
            id: 'usr-' + Date.now(),
            name: clean.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            email: clean,
            phone: '(555) 123-4567',
            role: 'customer',
            savedAddresses: ['120 West Market St, Apt 2B'],
            createdAt: new Date().toISOString(),
          },
          isAuthenticated: true,
        });
        return { success: true };
      },

      loginAsDemo: (role: UserRole) => {
        set({ user: DEMO_USERS[role], isAuthenticated: true });
      },

      register: async (name, email, phone) => {
        set({
          user: {
            id: 'usr-' + Date.now(),
            name,
            email,
            phone,
            role: 'customer',
            savedAddresses: [],
            createdAt: new Date().toISOString(),
          },
          isAuthenticated: true,
        });
        return { success: true };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateProfile: (data) => {
        set((state) => (state.user ? { user: { ...state.user, ...data } } : state));
      },

      addAddress: (address) => {
        set((state) => {
          if (!state.user) return state;
          const current = state.user.savedAddresses || [];
          return { user: { ...state.user, savedAddresses: [...current, address] } };
        });
      },

      removeAddress: (index) => {
        set((state) => {
          if (!state.user) return state;
          const current = [...(state.user.savedAddresses || [])];
          current.splice(index, 1);
          return { user: { ...state.user, savedAddresses: current } };
        });
      },
    }),
    { name: 'savora-auth' }
  )
);
