// src/app/support/support-detail/support-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SupportService, SupportTicket, SupportResponse } from '../../core/services/support.service';
import { AlertService } from '../../shared/service/alert.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-support-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support-detail.component.html',
  styleUrls: ['./support-detail.component.css']
})
export class SupportDetailComponent implements OnInit {
  ticket?: SupportTicket;
  loading = false;
  error: string | null = null;
  newMessage = '';

  isCreating = false;
  newTicket = { subject: '', message: '' };

  // ✅ Nuevo: para detectar si el usuario es admin
  isAdmin = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private supportService: SupportService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam === 'new') {
      this.isCreating = true;
      return;
    }

    const id = Number(idParam);
    if (isNaN(id) || id <= 0) {
      this.error = '❌ ID inválido';
      return;
    }

    // 🔍 Detectar rol desde localStorage (donde guardas el JWT)
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        this.isAdmin = payload?.roles?.includes('ADMIN');
      } catch {
        this.isAdmin = false;
      }
    }

    // 🔹 Cargar ticket según rol
    if (this.isAdmin) {
      this.loadAdminTicket(id);
    } else {
      this.loadUserTicket(id);
    }
  }

  // ✅ Carga de ticket de usuario normal
  loadUserTicket(id: number): void {
    this.loading = true;
    this.supportService.getUserTicketById(id).subscribe({
      next: (data) => {
        this.ticket = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Error al cargar ticket de usuario:', err);
        this.error = '❌ Error al cargar el ticket de usuario';
        this.loading = false;
      },
    });
  }

  // ✅ Carga de ticket de admin
  loadAdminTicket(id: number): void {
    this.loading = true;
    this.supportService.getAdminTicketById(id).subscribe({
      next: (data) => {
        this.ticket = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Error al cargar ticket de admin:', err);
        this.error = '❌ Error al cargar el ticket (admin)';
        this.loading = false;
      },
    });
  }





  sendResponse(): void {
    if (!this.ticket?.id || !this.newMessage.trim()) return;

    const send$ = this.isAdmin
      ? this.supportService.respond(this.ticket.id, this.newMessage)
      : this.supportService.respondAsUser(this.ticket.id, this.newMessage);

    send$.subscribe({
      next: (resp: SupportResponse) => {
        this.ticket?.responses.push(resp);
        this.newMessage = '';
        this.alertService.show('success', '💬 Mensaje enviado correctamente');
      },
      error: (err) => {
        console.error('❌ Error al enviar mensaje:', err);
        this.alertService.show('danger', '❌ No se pudo enviar el mensaje');
      },
    });
  }







  // ✅ Crear ticket con feedback visual
  createTicket(): void {
    if (!this.newTicket.subject.trim() || !this.newTicket.message.trim()) {
      this.alertService.show('warning', '⚠️ Debes llenar todos los campos');
      return;
    }

    this.supportService.create(this.newTicket).subscribe({
      next: () => {
        this.alertService.show('success', '✅ Ticket creado correctamente');
        this.newTicket = { subject: '', message: '' };

        // 🔁 Redirigir al listado después de breve pausa
        setTimeout(() => {
          this.router.navigate(['/support']);
        }, 1500);
      },
      error: () => this.alertService.show('danger', '❌ Error al crear el ticket'),
    });
  }
}


