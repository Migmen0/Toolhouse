
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../core/services/order.service';
import {Order, OrderStatus} from '../../core/models/order.model';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-admin-order-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-order-detail.component.html',
  styleUrls: ['./admin-order-detail.component.css']
})
export class AdminOrderDetailComponent implements OnInit {
  order: Order | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadOrder(id);
    } else {
      this.error = '❌ ID inválido';
    }
  }

  loadOrder(id: number): void {
    this.loading = true;
    this.error = null;
    this.orderService.getById(id).subscribe({
      next: (data) => {
        this.order = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || '❌ Error al cargar orden';
        this.loading = false;
      }
    });
  }

  updateStatus(newStatus: string): void {
    if (!this.order) return;



    this.orderService.updateStatus(this.order.id, newStatus as OrderStatus).subscribe({
      next: (updated) => {
        this.order = updated;
        this.alertService.show('success', '✅ Estado actualizado correctamente');
      },
      error: (err) =>
        this.alertService.show('danger', err?.error?.message || '❌ Error al actualizar estado')
    });
  }
}


