// src/app/admin/orders/admin-orders-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AdminOrderListComponent } from './admin-order-list.component';
import { AdminOrderDetailComponent } from './admin-order-detail.component';
import {CommonModule} from '@angular/common';

const routes: Routes = [
  { path: '', component: AdminOrderListComponent },
  { path: ':id', component: AdminOrderDetailComponent }
];

@NgModule({

  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class AdminOrdersRoutingModule {}
