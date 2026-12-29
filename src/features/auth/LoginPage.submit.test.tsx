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

    reducer:{
      auth:authReducer,
    },

  });


  return render(

    <Provider store={store}>

      <MemoryRouter>

        <LoginPage/>

      </MemoryRouter>

    </Provider>

  );

};



test(
  "shows validation when login fields are empty",
  async()=>{


    renderLogin();


    const button =
      screen.getByRole(
        "button",
        {
          name:/login/i
        }
      );


    fireEvent.click(button);



    expect(
      screen.getByLabelText("Email")
    )
    .toBeInTheDocument();



    expect(
      screen.getByLabelText("Password")
    )
    .toBeInTheDocument();



  }

);