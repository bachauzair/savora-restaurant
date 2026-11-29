export type DietaryTag = 'Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Chef Special' | 'Spicy' | 'Popular' | 'New';

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface CustomizationGroup {
  id: string;
  name: string;
  type: 'single' | 'multiple';
  required: boolean;
  options: CustomizationOption[];
}

export interface MenuItem {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount?: number;
  image: string;
  prepTime: number; // in minutes
  calories?: number;
  dietary?: DietaryTag[];
  spiceLevel?: 0 | 1 | 2 | 3;
  ingredients?: string[];
  isAvailable: boolean;
  customizationGroups?: CustomizationGroup[];
}

export interface SelectedCustomization {
  groupName: string;
  optionName: string;
  price: number;
}

export interface CartItem {
  id: string; // generated unique id: `${menuItemId}-${selected_options_hash}`
  menuItemId: number;
  name: string;
  basePrice: number;
  price: number; // total price per unit including customization additions
  quantity: number;
  image?: string;
  customizations?: SelectedCustomization[];
  specialInstructions?: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'out_for_delivery'
  | 'completed'
  | 'cancelled';

export type OrderType = 'delivery' | 'pickup' | 'dine_in';

export interface PlacedOrder {
  reference: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderType: OrderType;
  address?: string;
  tableNumber?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  delivery: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'restaurant_pay';
  paymentStatus: 'paid' | 'pending';
  notes?: string;
  status: OrderStatus;
  createdAt: string;
  estimatedMinutes: number;
  cancellationReason?: string;
}

export type ReservationStatus = 'pending' | 'confirmed' | 'seated' | 'completed' | 'cancelled';

export interface TableReservation {
  id: string;
  reference: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'main' | 'patio' | 'booth' | 'chef_table';
  occasion?: string;
  specialRequests?: string;
  status: ReservationStatus;
  createdAt: string;
}

export type UserRole = 'customer' | 'admin' | 'kitchen';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  savedAddresses?: string[];
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed' | 'free_delivery';
  discountValue: number; // percentage (e.g. 10 for 10%) or fixed amount (e.g. 5 for $5)
  minOrder: number;
  description: string;
  isActive: boolean;
  expiresAt?: string;
}
