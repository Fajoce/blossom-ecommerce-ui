/**
 * @vitest-environment jsdom
 */

import { vi, test, expect } from "vitest";

import {
  render,
  screen,
  fireEvent,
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


import LoginPage from "./LoginPage";

import authReducer from "./authSlice";



vi.mock("@mui/icons-material", () => ({

  Email: () => (
    <span>
      EmailIcon
    </span>
  ),

  Lock: () => (
    <span>
      LockIcon
    </span>
  ),

}));



const renderLogin = () => {

  const store = configureStore({

    reducer: {
      auth: authReducer,
    },

  });


  return render(

    <Provider store={store}>

      <MemoryRouter>

        <LoginPage />

      </MemoryRouter>

    </Provider>

  );

};



test(
  "renders password field as password input",
  () => {


    renderLogin();



    const passwordInput =
      screen.getByLabelText(
        "Password"
      ) as HTMLInputElement;



    expect(
      passwordInput.type
    )
    .toBe(
      "password"
    );


  }

);