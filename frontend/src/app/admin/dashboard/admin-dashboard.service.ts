// src/app/admin/dashboard/admin-dashboard.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, forkJoin, map } from 'rxjs';
import { SupportTicket } from '../../core/services/support.service';

export interface DashboardStats {
  users: number;
  products: number;
  orders: number;
  support: number; // Total de tickets
  open?: number;
  inProgress?: number;
  resolved?: number;
  closed?: number;
}

@Injectable({ providedIn: 'root' })
export class AdminDashboardService {
  private baseUrl = `${environment.apiBaseUrl}/api/admin/dashboard`;
  private supportUrl = `${environment.apiBaseUrl}/api/admin/support/all`;

  constructor(private http: HttpClient) {}

  /**
   * 🔹 Obtiene las métricas principales del panel
   * e incluye el total de tickets desde /api/admin/support/all
   */
  getStats(): Observable<DashboardStats> {
    // Hacemos peticiones paralelas
    return forkJoin({
      baseStats: this.http.get<DashboardStats>(this.baseUrl),
      tickets: this.http.get<SupportTicket[]>(this.supportUrl)
    }).pipe(
      map(({ baseStats, tickets }) => {
        // Calculamos totales según el estado
        const open = tickets.filter(t => t.status === 'OPEN').length;
        const inProgress = tickets.filter(t => t.status === 'IN_PROGRESS').length;
        const resolved = tickets.filter(t => t.status === 'RESOLVED').length;
        const closed = tickets.filter(t => t.status === 'CLOSED').length;

        return {
          ...baseStats,
          support: tickets.length, // 👈 total general de tickets
          open,
          inProgress,
          resolved,
          closed
        };
      })
    );
  }
}
