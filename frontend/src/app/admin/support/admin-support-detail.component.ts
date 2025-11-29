// src/app/admin/support/admin-support-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SupportService, SupportTicket, TicketStatus } from '../../core/services/support.service';
import { AlertService } from '../../shared/service/alert.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-support-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-support-detail.component.html',
  styleUrls: ['./admin-support-detail.component.css']
})
export class AdminSupportDetailComponent implements OnInit {
  ticket?: SupportTicket;
  loading = false;
  error = '';
  responseMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private supportService: SupportService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id && id > 0) {
      this.loadTicket(id);
    } else {
      this.error = '❌ ID inválido';
    }
  }

  loadTicket(id: number): void {
    this.loading = true;
    this.supportService.getById(id).subscribe({
      next: (data) => {
        this.ticket = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar ticket:', err);
        this.error = err?.error?.message || '❌ Error al cargar ticket';
        this.loading = false;
      }
    });
  }

  respond(): void {
    if (!this.ticket || !this.responseMessage.trim()) {
      this.alertService.show('warning', '⚠️ Escribe una respuesta antes de enviar');
      return;
    }

    this.supportService.respond(this.ticket.id, this.responseMessage).subscribe({
      next: () => {
        this.alertService.show('success', '💬 Respuesta enviada correctamente');
        this.responseMessage = '';
        // Recarga el ticket para mostrar la respuesta nueva
        setTimeout(() => this.loadTicket(this.ticket!.id), 800);
      },
      error: (err) => {
        console.error('Error al responder ticket:', err);
        this.alertService.show('danger', '❌ Error al responder');
      }
    });
  }

  updateStatus(status: TicketStatus): void {
    if (!this.ticket) return;

    this.supportService.updateStatus(this.ticket.id, status).subscribe({
      next: (updated) => {
        this.ticket = updated;
        this.alertService.show('success', `✅ Estado actualizado a ${status}`);
      },
      error: (err) => {
        console.error('Error al actualizar estado:', err);
        this.alertService.show('danger', '❌ No se pudo actualizar el estado');
      }
    });
  }

  closeTicket(): void {
    if (!this.ticket) return;

    if (confirm('⚠️ ¿Seguro que deseas cerrar este ticket?')) {
      this.supportService.close(this.ticket.id).subscribe({
        next: () => {
          this.alertService.show('success', '🛑 Ticket cerrado correctamente');
          setTimeout(() => this.router.navigate(['/admin/support']), 1200);
        },
        error: (err) => {
          console.error('Error al cerrar ticket:', err);
          this.alertService.show('danger', '❌ No se pudo cerrar el ticket');
        }
      });
    }
  }
}
