export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  preparationTime: number;
  available: boolean;
}

export interface CartItem {
  id: string;
  foodItem: FoodItem;
  quantity: number;
  selectedSize?: string;
  selectedToppings?: string[];
  specialInstructions?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image?: string;
}

export interface Address {
  id: string;
  title: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'cod' | 'momo' | 'paypal';
  title: string;
  details?: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'on-the-way' | 'delivered' | 'cancelled';
  deliveryAddress: Address;
  paymentMethod: PaymentMethod;
  estimatedDeliveryTime: number;
  createdAt: Date;
}

export interface PromoCode {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  minOrderAmount?: number;
}