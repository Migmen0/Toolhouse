// src/app/cart/cart-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CartComponent } from './cart.component';
import { AuthGuard } from '../core/guards/auth.guard';
import {CommonModule} from '@angular/common';

const routes: Routes = [
  {
    path: '',
    component: CartComponent,
    canActivate: [AuthGuard] // 🔒 Solo usuarios logueados pueden usar el carrito
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes),CommonModule],
  exports: [RouterModule]
})
export class CartRoutingModule {}
