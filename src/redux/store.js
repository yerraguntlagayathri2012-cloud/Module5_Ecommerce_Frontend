// src/redux/store.js
// Central Redux store combining all slices

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import cartReducer from './cartSlice';

const store = configureStore({
  reducer: {
    auth: authReducer, // Manages: user, token, login/logout
    cart: cartReducer, // Manages: cart items
  },
});

export default store;
