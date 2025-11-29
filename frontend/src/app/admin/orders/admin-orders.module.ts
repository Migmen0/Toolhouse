// src/app/admin/orders/admin-orders.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AdminOrdersRoutingModule } from './admin-orders-routing.module';

import { AdminOrderListComponent } from './admin-order-list.component';
import { AdminOrderDetailComponent } from './admin-order-detail.component';

@NgModule({

  imports: [
    CommonModule,
    RouterModule,
    AdminOrdersRoutingModule,
    AdminOrderListComponent,
    AdminOrderDetailComponent
  ]
})
export class AdminOrdersModule {}
