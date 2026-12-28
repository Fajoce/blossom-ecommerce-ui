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

  status: string;

  totalAmount: number;

  items: OrderItemResponse[];

  createdAt: string;
}
