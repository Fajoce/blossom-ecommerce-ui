import api from "../../api/axios";


export interface LoginRequest{

    email:string;
    password:string;

}


export interface LoginResponse{

    token:string;

}



export const loginApi =
async(
    request:LoginRequest
):Promise<LoginResponse> => {


    const response =
        await api.post<LoginResponse>(
            "/api/auth/login",
            request
        );


    return response.data;

};