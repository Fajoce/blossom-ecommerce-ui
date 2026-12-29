import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import orderReducer from "../features/orders/orderSlice";
import productReducer from "../features/products/productSlice";
import cartReducer
from "../features/cart/cartSlice";
import categoryReducer from "../features/categories/categorySlice";
import snackbarReducer
from "../shared/snackbar/snackbarSlice";
import dashboardReducer 
from "../features/dashboard/dashboardSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,

    products: productReducer,
    orders: orderReducer,
    categories: categoryReducer,
    cart:cartReducer,
    snackbar:snackbarReducer,
    dashboard: dashboardReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
