/**
 * @vitest-environment jsdom
 */
import "@testing-library/jest-dom/vitest";
import { vi, test, expect } from "vitest";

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


import LoginPage from "./LoginPage";

import authReducer from "./authSlice";


test(
  "renders login page",
  () => {

    const store = configureStore({

      reducer: {

        auth: authReducer,

      },

    });


    render(

      <Provider store={store}>

        <MemoryRouter>

          <LoginPage />

        </MemoryRouter>

      </Provider>

    );


    expect(
      screen.getByText("Welcome")
    )
    .toBeInTheDocument();


    expect(
      screen.getByLabelText("Email")
    )
    .toBeInTheDocument();


    expect(
      screen.getByLabelText("Password")
    )
    .toBeInTheDocument();


    expect(
      screen.getByRole(
        "button",
        {
          name: /login/i,
        }
      )
    )
    .toBeInTheDocument();


  }
);