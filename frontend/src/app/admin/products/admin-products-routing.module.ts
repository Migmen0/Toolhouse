// src/app/admin/products/admin-products-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminProductListComponent } from './admin-product-list.component';
import { AdminProductFormComponent } from './admin-product-form.component';
import {CommonModule} from '@angular/common';

const routes: Routes = [
  { path: '', component: AdminProductListComponent },
  { path: 'new', component: AdminProductFormComponent },
  { path: ':id/edit', component: AdminProductFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class AdminProductsRoutingModule {}
