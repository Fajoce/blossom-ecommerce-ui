import api from "../../api/axios";


export interface Category {

    id:number;

    name:string;

}



export async function getCategories():Promise<Category[]> {


    const response =
        await api.get<Category[]>(
            "/api/v1/categories"
        );


    return response.data;

}