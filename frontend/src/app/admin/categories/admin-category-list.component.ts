// src/app/admin/categories/admin-category-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CategoryService, Category } from '../../core/services/category.service';
import { Router } from '@angular/router';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-admin-category-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-category-list.component.html',
  styleUrls: ['./admin-category-list.component.css']
})
export class AdminCategoryListComponent implements OnInit {
  categories: Category[] = [];
  loading = false;
  error = '';

  constructor(
    private categoryService: CategoryService,
    private router: Router,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.error = '';
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || '❌ Error al cargar categorías';
        this.loading = false;
      }
    });
  }

  deleteCategory(id: number): void {
    if (!confirm('⚠️ ¿Seguro que quieres eliminar esta categoría?')) return;

    this.categoryService.delete(id).subscribe({
      next: () => {
        this.alertService.show('success', '✅ Categoría eliminada correctamente');
        this.loadCategories();
      },
      error: (err) =>
        this.alertService.show('danger', err?.error?.message || '❌ Error al eliminar categoría')
    });
  }

  goToCreate(): void {
    this.router.navigate(['/admin/categories/new']);
  }

  goToEdit(id: number): void {
    this.router.navigate(['/admin/categories', id, 'edit']);
  }

  trackByCategoryId(index: number, category: Category): number {
    return category.id;
  }
}


