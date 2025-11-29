// src/app/categories/category-list/category-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryService, Category } from '../../core/services/category.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];
  loading = true;

  constructor(private categoryService: CategoryService, private router: Router) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  newCategory() {
    this.router.navigate(['/categories/new']);
  }

  editCategory(id: number) {
    this.router.navigate(['/categories', id, 'edit']);
  }

  viewCategory(id: number) {
    this.router.navigate(['/categories', id]);
  }

  deleteCategory(id: number) {
    if (confirm('¿Seguro que deseas eliminar esta categoría?')) {
      this.categoryService.delete(id).subscribe(() => this.loadCategories());
    }
  }
}
