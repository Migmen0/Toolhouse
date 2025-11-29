// src/app/loans/loan-form/loan-form.component.ts
import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router, RouterModule} from '@angular/router';
import { LoanService, Loan } from '../loan.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-loan-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './loan-form.component.html',
  styleUrls: ['./loan-form.component.css']
})
export class LoanFormComponent implements OnInit {
  form!: FormGroup;
  editing = false;
  loanId: number | null = null;
  loading = false;
  error = '';
  success = '';

  constructor(
    private fb: FormBuilder,
    private loanService: LoanService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      toolId: ['', Validators.required],
      userId: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      status: ['PENDING', Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editing = true;
      this.loanId = Number(id);
      this.loadLoan(this.loanId);
    }
  }

  loadLoan(id: number) {
    this.loading = true;
    this.loanService.getById(id).subscribe({
      next: (loan: Loan) => {
        this.form.patchValue(loan);
        this.loading = false;
      },
      error: () => {
        this.error = '❌ No se pudo cargar el préstamo';
        this.loading = false;
      }
    });
  }

  save() {
    if (this.form.invalid) return;

    this.loading = true;
    this.error = '';
    this.success = '';

    if (this.editing && this.loanId) {
      this.loanService.update(this.loanId, this.form.value).subscribe({
        next: () => {
          this.success = '✅ Préstamo actualizado correctamente';
          this.loading = false;
          this.router.navigate(['/loans']);
        },
        error: () => {
          this.error = '❌ Error al actualizar préstamo';
          this.loading = false;
        }
      });
    } else {
      this.loanService.create(this.form.value).subscribe({
        next: () => {
          this.success = '✅ Préstamo creado correctamente';
          this.loading = false;
          this.router.navigate(['/loans']);
        },
        error: () => {
          this.error = '❌ Error al crear préstamo';
          this.loading = false;
        }
      });
    }
  }

  cancel() {
    this.router.navigate(['/loans']);
  }
}
