// src/app/categories/categories.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CategoriesRoutingModule } from './categories-routing.module';

// 📌 Componentes
import { CategoryListComponent } from './category-list/category-list.component';
import { CategoryDetailComponent } from './category-detail/category-detail.component';
import { CategoryFormComponent } from './category-form/category-form.component';

@NgModule({

  imports: [
    CommonModule,
    FormsModule,
    CategoryListComponent,
    CategoryDetailComponent,
    CategoryFormComponent,
    ReactiveFormsModule,
    CategoriesRoutingModule
  ]
})
export class CategoriesModule {}
