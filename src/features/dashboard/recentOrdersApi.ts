import api from "../../api/axios";

export interface RecentOrderResponse {

  id: number;

  items: OrderItemResponse[];

}


export interface OrderItemResponse {

  product: {

    id: number;

    name: string;

    price: number;

  };

  quantity: number;

  price: number;

  subtotal: number;

}


export const getRecentOrders = async (): Promise<RecentOrderResponse[]> => {

  const response = await api.get<RecentOrderResponse[]>(
    "/api/v1/admin/recent"
  );

  return response.data;

};