// src/app/admin/categories/admin-categories-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminCategoryListComponent } from './admin-category-list.component';
import { AdminCategoryFormComponent } from './admin-category-form.component';
import {CommonModule} from '@angular/common';

const routes: Routes = [
  { path: '', component: AdminCategoryListComponent },
  { path: 'new', component: AdminCategoryFormComponent },
  { path: ':id/edit', component: AdminCategoryFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class AdminCategoriesRoutingModule {}
