import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminDashboardService, DashboardStats } from './admin-dashboard.service';
import { CommonModule } from '@angular/common';
import { SupportService, SupportTicket } from '../../core/services/support.service';
import { of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  stats: DashboardStats = { users: 0, products: 0, orders: 0, support: 0 };
  ticketStats = {
    open: 0,
    inProgress: 0,
    resolved: 0,
    closed: 0
  };

  loading = false;
  error: string | null = null;

  constructor(
    private dashboardService: AdminDashboardService,
    private supportService: SupportService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadTicketStats();
  }

  // 🔹 Estadísticas generales
  loadStats(): void {
    this.loading = true;
    this.error = null;

    this.dashboardService.getStats()
      .pipe(
        map((data: any) => ({
          users: this.toNumberOrZero(data?.users),
          products: this.toNumberOrZero(data?.products),
          orders: this.toNumberOrZero(data?.orders),
          support: this.toNumberOrZero(data?.support)
        })),
        catchError((err) => {
          this.error = err?.error?.message || '❌ Error al cargar métricas';
          return of({ users: 0, products: 0, orders: 0, support: 0 } as DashboardStats);
        })
      )
      .subscribe({
        next: (safeStats: DashboardStats) => {
          this.stats = safeStats;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          if (!this.error) this.error = '❌ Error inesperado';
        }
      });
  }

  // 🔹 Carga los conteos por estado de tickets
  loadTicketStats(): void {
    this.supportService.getAll().subscribe({
      next: (tickets: SupportTicket[]) => {
        this.ticketStats.open = tickets.filter(t => t.status === 'OPEN').length;
        this.ticketStats.inProgress = tickets.filter(t => t.status === 'IN_PROGRESS').length;
        this.ticketStats.resolved = tickets.filter(t => t.status === 'RESOLVED').length;
        this.ticketStats.closed = tickets.filter(t => t.status === 'CLOSED').length;
      },
      error: (err) => {
        console.error('❌ Error al cargar los tickets:', err);
      }
    });
  }

  private toNumberOrZero(value: unknown): number {
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

  // 🔹 Navegaciones rápidas
  goToCategories(): void {
    this.router.navigate(['/admin/categories']);
  }

  goToCreateCategory(): void {
    this.router.navigate(['/admin/categories/new']);
  }

  goToProducts(): void {
    this.router.navigate(['/admin/products']);
  }

  goToCreateProduct(): void {
    this.router.navigate(['/admin/products/new']);
  }

  goToTickets(): void {
    this.router.navigate(['/admin/support']);
  }
}
