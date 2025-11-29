// src/app/admin/products/admin-products.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AdminProductsRoutingModule } from './admin-products-routing.module';
import { AdminProductListComponent } from './admin-product-list.component';
import { AdminProductFormComponent } from './admin-product-form.component';

@NgModule({

  imports: [
    CommonModule,
    FormsModule,
    AdminProductListComponent,
    AdminProductFormComponent,
    ReactiveFormsModule,
    AdminProductsRoutingModule
  ]
})
export class AdminProductsModule {}
