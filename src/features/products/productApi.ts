import axios from "axios";

import api from "../../api/axios";


export interface Product {

    id: number;

    name: string;

    description: string;

    price: number;

    stock: number;

    categoryId: number;

}



export interface ProductFilter {

    name?: string;

    categoryId?: number;

    minPrice?: number;

    maxPrice?: number;

}



export interface CreateProductRequest {

    name: string;

    description: string;

    price: number;

    stock: number;

    categoryId: number;

}



export interface UpdateProductRequest {

    name: string;

    description: string;

    price: number;

    stock: number;

    categoryId: number;

}



export async function getProducts(
    filters?: ProductFilter
): Promise<Product[]> {


    const response =
        await api.get<Product[]>(
            "/api/v1/products",
            {
                params: filters
            }
        );


    return response.data;

}



export async function createProduct(
    request: CreateProductRequest
): Promise<Product> {


    const response =
        await api.post<Product>(
            "/api/v1/products",
            request
        );


    return response.data;

}



export async function updateProduct(
    id: number,
    request: UpdateProductRequest
): Promise<Product> {


    const response =
        await api.put<Product>(
            `/api/v1/products/${id}`,
            request
        );


    return response.data;

}



export async function deleteProduct(
    id: number
): Promise<void> {


    try {


        await api.delete(
            `/api/v1/products/${id}`
        );


    } catch (error: unknown) {


        if (axios.isAxiosError(error)) {


            throw new Error(

                error.response?.data?.message ??
                "Error deleting product"

            );


        }


        throw new Error(
            "Unexpected error deleting product"
        );


    }
}
    export async function getProductById(
    id:number
):Promise<Product>{


    const response =
        await api.get<Product>(
            `/api/v1/products/${id}`
        );


    return response.data;

}

