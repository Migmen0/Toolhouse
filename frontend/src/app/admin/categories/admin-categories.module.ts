// src/app/admin/categories/admin-categories.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AdminCategoriesRoutingModule } from './admin-categories-routing.module';
import { AdminCategoryListComponent } from './admin-category-list.component';
import { AdminCategoryFormComponent } from './admin-category-form.component';

@NgModule({

  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AdminCategoryListComponent,
    AdminCategoryFormComponent,
    AdminCategoriesRoutingModule
  ]
})
export class AdminCategoriesModule {}
