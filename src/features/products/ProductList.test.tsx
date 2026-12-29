/**
 * @vitest-environment jsdom
 */

import { test, expect } from "vitest";

import {
  render,
  screen,
} from "@testing-library/react";

import {
  Provider,
} from "react-redux";

import {
  configureStore,
} from "@reduxjs/toolkit";

import {
  MemoryRouter,
} from "react-router-dom";


import ProductsPage from "./ProductsPage";

import productReducer from "./productSlice";



const renderProductsPage = () => {


  const store = configureStore({

    reducer: {

      products: productReducer,

    },

  });



  return render(

    <Provider store={store}>

      <MemoryRouter>

        <ProductsPage />

      </MemoryRouter>

    </Provider>

  );

};





test(
  "renders products page",
  () => {


    renderProductsPage();



    expect(
      screen.getByText(
        /products/i
      )
    )
    .toBeInTheDocument();


  }

);