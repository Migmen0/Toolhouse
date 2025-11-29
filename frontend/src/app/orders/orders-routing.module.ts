// src/app/orders/orders-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { OrderListComponent } from './order-list/order-list.component';
import { OrderDetailComponent } from './order-detail/order-detail.component';
import { CheckoutComponent } from './checkout/checkout.component';
import {CommonModule} from '@angular/common';

const routes: Routes = [
  { path: '', component: OrderListComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: ':id', component: OrderDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class OrdersRoutingModule {}
