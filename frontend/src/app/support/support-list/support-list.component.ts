// src/app/support/support-list/support-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SupportService, SupportTicket } from '../../core/services/support.service';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-support-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './support-list.component.html',
  styleUrls: ['./support-list.component.css']
})
export class SupportListComponent implements OnInit {
  tickets: SupportTicket[] = [];
  loading = false;
  error: string | null = null;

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
    this.supportService.getMyTickets().subscribe({
      next: (data) => {
        this.tickets = data;
        this.loading = false;
      },
      error: () => {
        this.error = '❌ Error al cargar tus tickets';
        this.loading = false;
      }
    });
  }

  goToDetail(id: number): void {
    this.router.navigate(['/support', id]);
  }

  createTicket(): void {
    this.router.navigate(['/support/new']);
  }
}


