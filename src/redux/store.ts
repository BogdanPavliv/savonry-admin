// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import ProductsReducer from "./features/products/productsSlice";
import UsersReducer from "./features/users/usersSlice";
import authReducer from "./features/auth/authSlice"; // якщо є
import headerReducer from './features/header/headerSlice';

const store = configureStore({
  reducer: {
    auth: authReducer, // якщо додавали раніше
    header: headerReducer,
    products: ProductsReducer,
    users: UsersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
