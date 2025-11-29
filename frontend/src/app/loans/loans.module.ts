// src/app/loans/loans.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { LoansRoutingModule } from './loans-routing.module';

import { LoanListComponent } from './loan-list/loan-list.component';
import { LoanDetailComponent } from './loan-detail/loan-detail.component';
import { LoanFormComponent } from './loan-form/loan-form.component';

@NgModule({

  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    LoanListComponent,
    LoanDetailComponent,
    LoanFormComponent,
    LoansRoutingModule
  ]
})
export class LoansModule {}
