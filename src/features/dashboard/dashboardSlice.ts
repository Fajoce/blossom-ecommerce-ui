import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import {
  getDashboard,
} from "./dashboardApi";


import type {
  DashboardResponse,
} from "./dashboardApi";


interface DashboardState {

  data: DashboardResponse | null;

  loading: boolean;

  error: string | null;

}


const initialState: DashboardState = {

  data: null,

  loading: false,

  error: null,

};


export const fetchDashboard = createAsyncThunk(
  "dashboard/fetchDashboard",
  async () => {

    return await getDashboard();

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
      );

  },

});


export default dashboardSlice.reducer;