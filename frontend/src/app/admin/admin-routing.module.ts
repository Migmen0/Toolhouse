// src/app/admin/admin.routes.ts
import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar.component';
import { AdminCategoryListComponent } from './categories/admin-category-list.component';
import { AdminCategoryFormComponent } from './categories/admin-category-form.component';
// 👉 Si tienes más secciones (productos, usuarios, etc.), impórtalas igual


export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      // 🔹 Ejemplo: categorías
      { path: 'categories', component: AdminCategoryListComponent },
      { path: 'categories/new', component: AdminCategoryFormComponent },

      // 🔹 Aquí puedes agregar más rutas:
      // { path: 'dashboard', component: AdminDashboardComponent },
      // { path: 'users', component: AdminUsersComponent },
      // { path: 'orders', component: AdminOrdersComponent },

      { path: '', redirectTo: 'categories', pathMatch: 'full' }
    ],
  },
];


