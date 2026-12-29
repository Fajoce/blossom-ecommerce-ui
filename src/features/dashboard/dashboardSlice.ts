import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getDashboard } from "./dashboardApi";
import { getRecentOrders } from "./recentOrdersApi";

import type { DashboardResponse } from "./dashboardApi";
import type { RecentOrderResponse } from "./recentOrdersApi";


interface DashboardState {

  data: DashboardResponse | null;

  recentOrders: RecentOrderResponse[];

  loading: boolean;

  error: string | null;

}


const initialState: DashboardState = {

  data: null,

  recentOrders: [],

  loading: false,

  error: null,

};



export const fetchDashboard = createAsyncThunk(
  "dashboard/fetchDashboard",
  async () => {

    return await getDashboard();

  }
);



export const fetchRecentOrders = createAsyncThunk(
  "dashboard/fetchRecentOrders",
  async () => {

    console.log("EJECUTANDO fetchRecentOrders");

    const response = await getRecentOrders();

    console.log(
      "RESPUESTA getRecentOrders",
      response
    );

    return response;

  }
);



const dashboardSlice = createSlice({

  name: "dashboard",

  initialState,


  reducers: {},


  extraReducers: (builder) => {

    builder


      .addCase(
        fetchDashboard.pending,
        (state) => {

          state.loading = true;

        }
      )


      .addCase(
        fetchDashboard.fulfilled,
        (
          state,
          action
        ) => {

          state.loading = false;

          state.data = action.payload;

        }
      )


      .addCase(
        fetchDashboard.rejected,
        (
          state,
          action
        ) => {

          state.loading = false;

          state.error =
            action.error.message ??
            "Error loading dashboard";

        }
      )


      .addCase(
        fetchRecentOrders.fulfilled,
        (
          state,
          action
        ) => {

          console.log(
            "GUARDANDO EN REDUX",
            action.payload
          );

          state.recentOrders = action.payload;

        }
      );

  },

});


export default dashboardSlice.reducer;