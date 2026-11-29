import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TableReservation, ReservationStatus } from '@/types';
import { syncReservationToSupabase } from '@/lib/dbService';

interface ReservationsState {
  reservations: TableReservation[];
  createReservation: (
    data: Omit<TableReservation, 'id' | 'reference' | 'status' | 'createdAt'>
  ) => TableReservation;
  updateStatus: (id: string, status: ReservationStatus) => void;
  getReservation: (reference: string) => TableReservation | undefined;
}

const makeRef = () =>
  'RES-' + Math.random().toString(36).substring(2, 6).toUpperCase();

const todayStr = new Date().toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];

const INITIAL_RESERVATIONS: TableReservation[] = [
  {
    id: 'res-1',
    reference: 'RES-7821',
    name: 'Julian Sterling',
    email: 'julian.sterling@example.com',
    phone: '(555) 349-1102',
    date: todayStr,
    time: '19:00',
    guests: 4,
    seatingArea: 'booth',
    occasion: 'Anniversary Dinner',
    specialRequests: 'Quiet booth with champagne on arrival if possible.',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
  },
  {
    id: 'res-2',
    reference: 'RES-4419',
    name: 'Camila Rodriguez',
    email: 'camila.r@example.com',
    phone: '(555) 782-9901',
    date: todayStr,
    time: '20:30',
    guests: 2,
    seatingArea: 'patio',
    occasion: 'Romantic Date',
    specialRequests: 'Outdoor heat lamp nearby.',
    status: 'seated',
    createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: 'res-3',
    reference: 'RES-9932',
    name: 'David Kim',
    email: 'david.k@example.com',
    phone: '(555) 601-2244',
    date: tomorrow,
    time: '18:30',
    guests: 6,
    seatingArea: 'chef_table',
    occasion: 'Business Dinner',
    specialRequests: 'Pairing recommendations from the sommelier.',
    status: 'pending',
    createdAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
  },
];

export const useReservationsStore = create<ReservationsState>()(
  persist(
    (set, get) => ({
      reservations: INITIAL_RESERVATIONS,

      createReservation: (data) => {
        const newReservation: TableReservation = {
          ...data,
          id: 'res-' + Date.now(),
          reference: makeRef(),
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ reservations: [newReservation, ...state.reservations] }));
        syncReservationToSupabase(newReservation);
        return newReservation;
      },

      updateStatus: (id, status) => {
        set((state) => ({
          reservations: state.reservations.map((r) =>
            r.id === id ? { ...r, status } : r
          ),
        }));
      },

      getReservation: (reference) => {
        return get().reservations.find(
          (r) => r.reference.toUpperCase() === reference.trim().toUpperCase()
        );
      },
    }),
    { name: 'savora-reservations' }
  )
);
