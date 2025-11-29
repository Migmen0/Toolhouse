// src/app/admin/support/admin-support-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SupportService, SupportTicket } from '../../core/services/support.service';
import { AlertService } from '../../shared/service/alert.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-support-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-support-list.component.html',
  styleUrls: ['./admin-support-list.component.css']
})
export class AdminSupportListComponent implements OnInit {
  tickets: SupportTicket[] = [];
  loading = false;
  error = '';

  constructor(
    private supportService: SupportService,
    private router: Router,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.loading = true;
    this.error = '';

    this.supportService.getAll().subscribe({
      next: (data) => {
        console.log('📨 Tickets cargados (admin):', data);

        // Validación de respuesta
        if (Array.isArray(data)) {
          if (data.length === 0) {
            this.error = '⚠️ No hay tickets de soporte en este momento.';
          }
          this.tickets = data;
        } else {
          this.tickets = [];
          this.error = '⚠️ Respuesta inesperada del servidor.';
          console.warn('Respuesta no esperada:', data);
        }

        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        console.error('❌ Error al cargar tickets (admin):', err);

        if (err.status === 403 || err.status === 401) {
          this.error = '🚫 No tienes permisos para ver los tickets.';
          this.alertService.show('danger', this.error);
        } else if (err.status === 0) {
          this.error = '🌐 No se pudo conectar con el servidor.';
        } else {
          this.error = err?.error?.message || '❌ Error al cargar los tickets.';
        }
      }
    });
  }

  viewDetail(ticketId: number): void {
    if (!ticketId) {
      this.alertService.show('warning', '⚠️ ID de ticket inválido');
      return;
    }

    this.router.navigate(['/admin/support', ticketId]);
  }

  trackByTicketId(index: number, ticket: SupportTicket): number {
    return ticket.id;
  }
}


