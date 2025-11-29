// src/app/orders/order-list/order-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../core/services/order.service';
import { Order } from '../../core/models/order.model';
import { AuthService } from '../../core/services/auth.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.css']
})
export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  error = '';
  isAdmin = false;

  constructor(
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.hasRole('ADMIN');
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.error = '';

    const request = this.isAdmin
      ? this.orderService.getAll()
      : this.orderService.getMyOrders();

    request.subscribe({
      next: (res) => {
        this.orders = res;
        this.loading = false;
      },
      error: () => {
        this.error = '❌ Error al cargar órdenes';
        this.loading = false;
      }
    });
  }

  viewOrder(id: number): void {
    this.router.navigate(['/orders', id]);
  }

  newOrder(): void {
    this.router.navigate(['/orders/checkout']);
  }
}
