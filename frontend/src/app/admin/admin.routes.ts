// src/app/admin/admin.routes.ts
import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';

// 📊 Dashboard
import { AdminDashboardComponent } from './dashboard/admin-dashboard.component';

// 📂 Categorías
import { AdminCategoryListComponent } from './categories/admin-category-list.component';
import { AdminCategoryFormComponent } from './categories/admin-category-form.component';

// 🛠️ Productos
import { AdminProductListComponent } from './products/admin-product-list.component';
import { ProductAdminComponent } from '../products/product-admin/product-admin.component';

// 🧾 Órdenes
import { AdminOrderListComponent } from './orders/admin-order-list.component';
import { AdminOrderDetailComponent } from './orders/admin-order-detail.component';

// 🎫 Soporte (nuevo)
import { AdminSupportListComponent } from './support/admin-support-list.component';
import { AdminSupportDetailComponent } from './support/admin-support-detail.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      // 🏠 Redirección inicial
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      // 📊 Dashboard
      { path: 'dashboard', component: AdminDashboardComponent },

      // 📂 Categorías
      {
        path: 'categories',
        children: [
          { path: '', component: AdminCategoryListComponent },
          { path: 'new', component: AdminCategoryFormComponent },
          {
            path: ':id/edit',
            component: AdminCategoryFormComponent,
            data: { editMode: true },
          },
        ],
      },

      // 🛠️ Productos
      {
        path: 'products',
        children: [
          { path: '', component: AdminProductListComponent },
          { path: 'new', component: ProductAdminComponent },
          {
            path: ':id/edit',
            loadComponent: () =>
              import('../products/product-admin/product-admin.component').then(
                (m) => m.ProductAdminComponent
              ),
            data: { editMode: true },
          },
        ],
      },

      // 🧾 Órdenes
      {
        path: 'orders',
        children: [
          { path: '', component: AdminOrderListComponent },
          { path: ':id', component: AdminOrderDetailComponent },
        ],
      },

      // 🎫 Soporte (nuevo)
      {
        path: 'support',
        children: [
          { path: '', component: AdminSupportListComponent },
          { path: ':id', component: AdminSupportDetailComponent },
        ],
      },
    ],
  },
];


