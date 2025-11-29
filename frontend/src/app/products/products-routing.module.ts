// src/app/products/products-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';


// Componentes existentes
import { ProductListComponent } from './product-list/product-list.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { ProductAdminComponent } from './product-admin/product-admin.component';


// 🛡️ Guard opcional: solo admins pueden acceder
import { adminGuard } from '../core/guards/admin.guard';


const routes: Routes = [
  {
    path: '',
    component: ProductListComponent,
    title: 'Productos - ToolHouse'
  },
  {
    path: 'admin/add',
    component: ProductAdminComponent,
    canActivate: [adminGuard],
    title: 'Nuevo Producto (Admin) - ToolHouse'
  },
  {
    path: ':id',
    component: ProductDetailComponent,
    title: 'Detalle de Producto - ToolHouse'
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class ProductsRoutingModule {}






