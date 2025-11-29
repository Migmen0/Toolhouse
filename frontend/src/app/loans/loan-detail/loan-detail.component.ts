// src/app/loans/loan-detail/loan-detail.component.ts
import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router, RouterModule} from '@angular/router';
import { LoanService, Loan } from '../loan.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-loan-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './loan-detail.component.html',
  styleUrls: ['./loan-detail.component.css']
})
export class LoanDetailComponent implements OnInit {
  loan: Loan | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private loanService: LoanService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadLoan(id);
    }
  }

  loadLoan(id: number) {
    this.loanService.getById(id).subscribe({
      next: (data) => {
        this.loan = data;
        this.loading = false;
      },
      error: () => {
        this.error = '❌ No se pudo cargar el préstamo';
        this.loading = false;
      }
    });
  }

  goBack() {
    this.router.navigate(['/loans']);
  }
}
