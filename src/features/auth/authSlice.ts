import {
  createAsyncThunk,
  createSlice
} from "@reduxjs/toolkit";

import {
  loginApi,
  type LoginRequest
} from "./authApi";

import {
  jwtDecode
} from "jwt-decode";


interface JwtPayload {

  sub:string;

  userId:number;

  role:string;

  exp:number;

}



interface AuthState {

  token:string|null;

  role:string|null;

  loading:boolean;

  error:string|null;

}




const token =
  localStorage.getItem("token");



let initialRole:string|null = null;



if(token){

  try {

    const decoded =
      jwtDecode<JwtPayload>(token);


    initialRole =
      decoded.role
        ?.replace("ROLE_","")
        .toUpperCase()
        ?? null;


  }
  catch(error){

    console.error(
      "Invalid token",
      error
    );


    localStorage.removeItem("token");

  }

}




const initialState:AuthState = {


  token,


  role:initialRole,


  loading:false,


  error:null

};





export const loginAction =
createAsyncThunk<

{
  token:string;

  role:string;

},

LoginRequest

>(


"auth/login",


async(
 request,
 {rejectWithValue}
)=>{


 try {


  const response =
    await loginApi(request);



  localStorage.setItem(
    "token",
    response.token
  );



  const decoded =
    jwtDecode<JwtPayload>(
      response.token
    );



  return {


    token:
      response.token,


    role:
      decoded.role
        ?.replace("ROLE_","")
        .toUpperCase()
        ?? ""

  };



 }
 catch(error:any){


  return rejectWithValue(

    error.message
      ??
    "Invalid credentials"

  );


 }


}


);






const authSlice =
createSlice({


name:"auth",


initialState,



reducers:{


logout:(state)=>{


 state.token=null;


 state.role=null;


 localStorage.removeItem(
  "token"
 );


}


},





extraReducers:(builder)=>{


builder


.addCase(
 loginAction.pending,
 (state)=>{


  state.loading=true;


  state.error=null;


 }

)



.addCase(
 loginAction.fulfilled,
 (state,action)=>{


  state.loading=false;



  state.token =
    action.payload.token;



  state.role =
    action.payload.role;


 }

)





.addCase(
 loginAction.rejected,
 (state,action)=>{


  state.loading=false;



  state.error =
    (action.payload as string)
    ??
    "Invalid credentials";


 }

);



}



});





export const {
 logout
}=authSlice.actions;



export default authSlice.reducer;