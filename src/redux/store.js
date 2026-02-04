import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './slice/cartSlice.jsx'
import authReducer from './slice/authSlice.jsx'
export const store = configureStore({
  reducer: {
    cart:cartReducer,
    auth:authReducer,
  },
})