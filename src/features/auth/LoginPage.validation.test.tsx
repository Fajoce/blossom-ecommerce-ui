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
    <span data-testid="email-icon">
      EmailIcon
    </span>
  ),

  Lock: () => (
    <span data-testid="lock-icon">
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
  "allows user to type email and password",
  () => {


    renderLogin();


    const emailInput =
      screen.getByLabelText("Email");


    const passwordInput =
      screen.getByLabelText("Password");



    fireEvent.change(
      emailInput,
      {
        target:{
          value:"fabio@test.com"
        }
      }
    );


    fireEvent.change(
      passwordInput,
      {
        target:{
          value:"123456"
        }
      }
    );



    expect(emailInput)
      .toHaveValue("fabio@test.com");


    expect(passwordInput)
      .toHaveValue("123456");


  }
);