import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getCategories, type Category } from "./categoryApi";

interface CategoryState {
  categories: Category[];

  loading: boolean;

  error: string | null;
}

const initialState: CategoryState = {
  categories: [],

  loading: false,

  error: null,
};

export const fetchCategories = createAsyncThunk(
  "categories/get",

  async () => {
    return await getCategories();
  },
);

const categorySlice = createSlice({
  name: "categories",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(
      fetchCategories.fulfilled,

      (state, action) => {
        state.categories = action.payload;
      },
    );
  },
});

export default categorySlice.reducer;
