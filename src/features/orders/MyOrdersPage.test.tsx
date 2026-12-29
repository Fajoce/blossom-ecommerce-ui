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


import MyOrdersPage from "./MyOrdersPage";

import orderReducer from "./orderSlice";



const renderOrdersPage = () => {


  const store = configureStore({

    reducer: {

      orders: orderReducer,

    },


    preloadedState: {

      orders: {

        orders: [

          {
            id: 1,

            status: "CREATED",

            totalAmount: 50000,

            createdAt:
              "2026-12-29T10:00:00",

          },


          {
            id: 2,

            status: "CREATED",

            totalAmount: 120000,

            createdAt:
              "2026-12-29T11:00:00",

          },


        ],

        loading:false,

        error:null,

      },

    },

  });



  return render(

    <Provider store={store}>

      <MemoryRouter>

        <MyOrdersPage />

      </MemoryRouter>

    </Provider>

  );

};





test(
  "renders user orders",
  () => {


    renderOrdersPage();



    expect(

      screen.getByText(
        "My Orders"
      )

    )
    .toBeInTheDocument();



    expect(

      screen.getByText(
        "#1"
      )

    )
    .toBeInTheDocument();



    expect(

      screen.getByText(
        "#2"
      )

    )
    .toBeInTheDocument();



  }

);