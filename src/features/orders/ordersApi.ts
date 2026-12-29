import api from "../../api/axios";

export interface OrderItemRequest {
  productId: number;

  quantity: number;
}

export interface CreateOrderRequest {
  items: OrderItemRequest[];
}

export interface OrderItemResponse {
  productId: number;
  productName: string;
  quantity: number;

  price: number;
  subtotal: number;
}

export interface OrderResponse {
  id: number;
  userId: number;
  userName: string;
  email: string;
  status: string;
  totalAmount: number;
  items: OrderItemResponse[];
  createdAt: string;
}

export const createOrder = async (request: CreateOrderRequest) => {
  const response = await api.post("/api/v1/orders", request);
  console.log("ORDER RESPONSE:", response.data);
  return response.data;
};

export const getMyOrders = async () => {
  const response = await api.get("/api/v1/orders/me");

  return response.data;
};
export const getOrderById = async (id: number) => {
  const response = await api.get<OrderResponse>(`/api/v1/orders/${id}`);

  return response.data;
};
