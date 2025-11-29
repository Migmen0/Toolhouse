// ✅ src/app/core/services/support.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

// ------------------------------
// Tipos y modelos
// ------------------------------
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface SupportResponse {
  id: number;
  message: string;
  createdAt: string;
  admin?: { username: string };
  user?: { username: string };
}

export interface SupportTicket {
  id: number;
  subject: string;
  message: string;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
  user: { username: string; email: string };
  responses: SupportResponse[];
}

// ------------------------------
// Servicio principal de soporte
// ------------------------------
@Injectable({ providedIn: 'root' })
export class SupportService {
  private userUrl = `${environment.apiBaseUrl}/api/support`;
  private adminUrl = `${environment.apiBaseUrl}/api/admin/support`;

  constructor(private http: HttpClient) {}

  // ============================
  // 🔹 SECCIÓN USUARIO
  // ============================

  /** Crear un nuevo ticket (USER) */
  create(data: { subject: string; message: string }): Observable<SupportTicket> {
    return this.http.post<SupportTicket>(`${this.userUrl}`, {
      subject: data.subject,
      message: data.message
    });
  }

  /** Obtener todos los tickets del usuario */
  getMyTickets(): Observable<SupportTicket[]> {
    return this.http.get<SupportTicket[]>(`${this.userUrl}/my-tickets`);
  }

  /** Obtener detalle de ticket del usuario */
  getUserTicketById(id: number): Observable<SupportTicket> {
    return this.http.get<SupportTicket>(`${this.userUrl}/${id}`);
  }

  // ============================
  // 🔹 SECCIÓN ADMIN
  // ============================

  /** Listar todos los tickets (ADMIN) */
  getAll(): Observable<SupportTicket[]> {
    return this.http.get<SupportTicket[]>(`${this.adminUrl}/all`);
  }

  /** Obtener detalle de ticket (ADMIN) */
  getAdminTicketById(id: number): Observable<SupportTicket> {
    return this.http.get<SupportTicket>(`${this.adminUrl}/${id}`);
  }

  /** Cambiar estado del ticket (ADMIN) */
  updateStatus(id: number, status: TicketStatus): Observable<SupportTicket> {
    return this.http.put<SupportTicket>(`${this.adminUrl}/${id}/status`, { status });
  }

  /** Responder a un ticket (ADMIN) */
  respond(id: number, message: string): Observable<SupportResponse> {
    return this.http.post<SupportResponse>(`${this.adminUrl}/${id}/respond`, { message });
  }

  /** Cerrar ticket (ADMIN) */
  close(id: number): Observable<void> {
    return this.http.post<void>(`${this.adminUrl}/${id}/close`, {});
  }

  // ============================
  // 🧩 MÉTODO COMPATIBLE (AUTO)
  // ============================
  /**
   * Devuelve el ticket según el tipo de usuario autenticado
   * (usa adminUrl si el usuario es admin, userUrl si es usuario normal)
   */
  getById(id: number, isAdmin: boolean = false): Observable<SupportTicket> {
    const base = isAdmin ? this.adminUrl : this.userUrl;
    return this.http.get<SupportTicket>(`${base}/${id}`);
  }

  /** Responder ticket (USER) */
  respondAsUser(id: number, message: string): Observable<SupportResponse> {
    return this.http.post<SupportResponse>(`${this.userUrl}/${id}/respond`, { message });
  }






}
