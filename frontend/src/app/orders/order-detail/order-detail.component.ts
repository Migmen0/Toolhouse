// ✅ src/app/orders/order-detail/order-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';
import { Order, OrderStatus } from '../../core/models/order.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.css']
})
export class OrderDetailComponent implements OnInit {
  order: Order | null = null;
  loading = true;
  error = '';
  isAdmin = false;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.hasRole('ADMIN');
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadOrder(id);
  }

  // 🔹 Cargar detalle de la orden
  loadOrder(id: number): void {
    const request = this.isAdmin
      ? this.orderService.getAll()
      : this.orderService.getMyOrders();

    request.subscribe({
      next: (orders: Order[]) => {
        this.order = orders.find(o => o.id === id) || null;
        if (!this.order) {
          this.error = '⚠️ Orden no encontrada';
        }
        this.loading = false;
      },
      error: () => {
        this.error = '❌ Error al cargar la orden';
        this.loading = false;
      }
    });
  }

  // 🔹 Cambiar estado (solo ADMIN)
  updateStatus(status: string): void {
    if (!this.order) return;

    this.loading = true;
    this.orderService.updateStatus(this.order.id, status as OrderStatus).subscribe({
      next: (updated: Order) => {
        this.order = updated;
        this.loading = false;
      },
      error: () => {
        this.error = '❌ Error al actualizar estado';
        this.loading = false;
      }
    });
  }
}


