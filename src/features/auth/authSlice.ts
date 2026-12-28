import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { loginApi, type LoginRequest } from "./authApi";

interface AuthState {
  token: string | null;

  loading: boolean;

  error: string | null;
}

const initialState: AuthState = {

  token:
    typeof localStorage !== "undefined"
      ? localStorage.getItem("token")
      : null,

  loading: false,

  error: null,

};

// LOGIN

export const loginAction = createAsyncThunk<string, LoginRequest>(
  "auth/login",

  async (request, { rejectWithValue }) => {
    try {
      const response = await loginApi(request);

      localStorage.setItem(
        "token",

        response.token,
      );

      return response.token;
    } catch (error: any) {
      return rejectWithValue(error.message ?? "Invalid credentials");
    }
  },
);

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    logout: (state) => {
      state.token = null;

      localStorage.removeItem("token");
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(
        loginAction.pending,

        (state) => {
          state.loading = true;

          state.error = null;
        },
      )

      .addCase(
        loginAction.fulfilled,

        (
          state,

          action,
        ) => {
          state.loading = false;

          state.token = action.payload;
        },
      )

      .addCase(
        loginAction.rejected,

        (
          state,

          action,
        ) => {
          state.loading = false;

          state.error = (action.payload as string) ?? "Invalid credentials";
        },
      );
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
