// src/app/admin/support/admin-support-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminSupportListComponent } from './admin-support-list.component';
import { AdminSupportDetailComponent } from './admin-support-detail.component';
import {CommonModule} from '@angular/common';

const routes: Routes = [
  { path: '', component: AdminSupportListComponent },
  { path: ':id', component: AdminSupportDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class AdminSupportRoutingModule {}
