import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Order, OrderStatus } from '../models/order.model';


// 🧾 Interfaz para crear órdenes con datos de envío y pago
export interface CreateOrderRequest {
  address: string;
  phone: string;
  paymentMethod: string;
  notes?: string;

}



@Injectable({ providedIn: 'root' })
export class OrderService {
  private baseUrl = `${environment.apiBaseUrl}/api/orders`;

  constructor(private http: HttpClient) {}

  /** 🟢 Crear una nueva orden (usuario autenticado) */
  createOrder(payload: CreateOrderRequest): Observable<Order> {
    return this.http.post<Order>(this.baseUrl, payload);
  }

  /** 🟢 Obtener órdenes del usuario actual */
  getMyOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.baseUrl);
  }

  /** 🟢 Obtener todas las órdenes (solo ADMIN) */
  getAll(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/all`);
  }

  /** 🟢 Obtener detalle de una orden por ID */
  getById(orderId: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/${orderId}`);
  }

  /** 🟢 Cambiar estado de una orden (solo ADMIN) */
  updateStatus(orderId: number, status: OrderStatus): Observable<Order> {
    return this.http.put<Order>(
      `${this.baseUrl}/${orderId}/status?status=${status}`,
      {}
    );
  }
}


