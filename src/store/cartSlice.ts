import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, PromoCode } from '../types';

interface CartState {
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  appliedPromo: PromoCode | null;
  promoDiscount: number;
}

const initialState: CartState = {
  items: [],
  subtotal: 0,
  tax: 0,
  deliveryFee: 30000, // 30k VND delivery fee
  total: 0,
  appliedPromo: null,
  promoDiscount: 0,
};

const calculateTotals = (state: CartState) => {
  state.subtotal = state.items.reduce((sum, item) => sum + (item.foodItem.price * item.quantity), 0);
  state.tax = state.subtotal * 0.1; // 10% tax
  
  let discount = 0;
  if (state.appliedPromo) {
    if (state.appliedPromo.type === 'percentage') {
      discount = state.subtotal * (state.appliedPromo.discount / 100);
    } else {
      discount = state.appliedPromo.discount;
    }
  }
  state.promoDiscount = discount;
  
  state.total = state.subtotal + state.tax + state.deliveryFee - discount;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(item => 
        item.foodItem.id === action.payload.foodItem.id &&
        item.selectedSize === action.payload.selectedSize &&
        JSON.stringify(item.selectedToppings) === JSON.stringify(action.payload.selectedToppings)
      );
      
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      calculateTotals(state);
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      calculateTotals(state);
    },
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.items.find(item => item.id === action.payload.id);
      if (item) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter(item => item.id !== action.payload.id);
        } else {
          item.quantity = action.payload.quantity;
        }
      }
      calculateTotals(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.appliedPromo = null;
      calculateTotals(state);
    },
    applyPromo: (state, action: PayloadAction<PromoCode>) => {
      if (!action.payload.minOrderAmount || state.subtotal >= action.payload.minOrderAmount) {
        state.appliedPromo = action.payload;
        calculateTotals(state);
      }
    },
    removePromo: (state) => {
      state.appliedPromo = null;
      calculateTotals(state);
    },
  },
});

export const { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  applyPromo, 
  removePromo 
} = cartSlice.actions;
export default cartSlice.reducer;