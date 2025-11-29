// src/app/core/models/order.model.ts

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export type OrderStatus =
  | 'PENDING'
  | 'PAID'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED';

export interface Order {
  id: number;
  username: string;         // 👤 Usuario dueño de la orden
  total: number;
  status: OrderStatus;
  createdAt: string;
  items: OrderItem[];

  // 🆕 Campos añadidos para checkout
  shippingAddress?: string; // Dirección de envío
  notes?: string;           // Notas opcionales del cliente
}


