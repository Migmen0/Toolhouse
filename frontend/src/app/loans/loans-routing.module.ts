// src/app/loans/loans-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoanListComponent } from './loan-list/loan-list.component';
import { LoanDetailComponent } from './loan-detail/loan-detail.component';
import { LoanFormComponent } from './loan-form/loan-form.component';
import {CommonModule} from '@angular/common';

const routes: Routes = [
  { path: '', component: LoanListComponent },
  { path: 'new', component: LoanFormComponent },
  { path: ':id', component: LoanDetailComponent },
  { path: ':id/edit', component: LoanFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class LoansRoutingModule {}
