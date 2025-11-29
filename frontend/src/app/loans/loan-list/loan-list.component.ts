import { Component, OnInit } from '@angular/core';
import {Router, RouterModule} from '@angular/router';
import { LoanService, Loan } from '../loan.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './loan-list.component.html',
  styleUrls: ['./loan-list.component.css']
})
export class LoanListComponent implements OnInit {
  loans: Loan[] = [];
  loading = true;

  constructor(private loanService: LoanService, private router: Router) {}

  ngOnInit(): void {
    this.loadLoans();
  }

  loadLoans() {
    this.loanService.getAll().subscribe({
      next: (data) => {
        this.loans = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  goToDetail(id: number) {
    this.router.navigate(['/loans', id]);
  }

  newLoan() {
    this.router.navigate(['/loans/new']);
  }
}
