// src/app/checkout/checkout.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { CheckoutComponent } from './checkout.component';
import { CheckoutRoutingModule } from './checkout-routing.module';

@NgModule({

  imports: [
    CommonModule,
    FormsModule,
    CheckoutComponent,
    RouterModule,
    CheckoutRoutingModule
  ]
})
export class CheckoutModule {}
