import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { createOrder, getMyOrders } from "./ordersApi";
import axios from "axios";

export const fetchMyOrders = createAsyncThunk("orders/fetch", async () => {
  return await getMyOrders();
});

export const createOrderAction = createAsyncThunk(
  "orders/create",
  async (request: any, { rejectWithValue }) => {
    try {
      return await createOrder(request);
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data?.message ??
            "Error creating order - stock is insufficient",
        );
      }

      return rejectWithValue("Unexpected error");
    }
  },
);

interface OrderState {
  orders: any[];

  loading: boolean;

  error: string | null;
}

const initialState: OrderState = {
  orders: [],

  loading: false,

  error: null,
};

const orderSlice = createSlice({
  name: "orders",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Obtener órdenes
      .addCase(fetchMyOrders.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false;

        state.orders = action.payload;
      })

      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message ?? "Error loading orders";
      })

      // Crear orden
      .addCase(createOrderAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(createOrderAction.fulfilled, (state, action) => {
        state.loading = false;

        state.orders.push(action.payload);
      })

      .addCase(createOrderAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.error.message ?? "Error creating order";
      });
  },
});

export default orderSlice.reducer;
