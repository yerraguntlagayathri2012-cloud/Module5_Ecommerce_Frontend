// src/redux/cartSlice.js
// Manages shopping cart state globally

import { createSlice } from '@reduxjs/toolkit';

// Load cart from localStorage so it persists across page refreshes
const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: savedCart, // Array of { product, name, price, image, quantity }
  },
  reducers: {
    // Add item to cart OR increase quantity if already exists
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existing = state.items.find((item) => item.product === newItem.product);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...newItem, quantity: 1 });
      }

      localStorage.setItem('cart', JSON.stringify(state.items));
    },

    // Remove item completely from cart
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.product !== action.payload);
      localStorage.setItem('cart', JSON.stringify(state.items));
    },

    // Increase quantity by 1
    increaseQty: (state, action) => {
      const item = state.items.find((i) => i.product === action.payload);
      if (item) item.quantity += 1;
      localStorage.setItem('cart', JSON.stringify(state.items));
    },

    // Decrease quantity or remove if it reaches 0
    decreaseQty: (state, action) => {
      const item = state.items.find((i) => i.product === action.payload);
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          state.items = state.items.filter((i) => i.product !== action.payload);
        }
      }
      localStorage.setItem('cart', JSON.stringify(state.items));
    },

    // Empty the entire cart
    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem('cart');
    },
  },
});

export const { addToCart, removeFromCart, increaseQty, decreaseQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
