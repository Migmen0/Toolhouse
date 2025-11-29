// src/app/home/home.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../core/services/product.service';
import { CategoryService, Category } from '../core/services/category.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  loading = true;
  searchTerm = '';


  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private router: Router
  ) {}


  ngOnInit(): void {
    this.loadData();
  }


  loadData(): void {
    this.loading = true;
    this.productService.all().subscribe({
      next: (prods) => {
        this.products = prods.slice(0, 8); // solo los primeros 8 productos destacados
        this.loading = false;
      },
      error: () => (this.loading = false)
    });


    this.categoryService.getAll().subscribe({
      next: (cats) => (this.categories = cats),
      error: () => (this.categories = [])
    });
  }


  search(): void {
    this.router.navigate(['/products'], {
      queryParams: { q: this.searchTerm }
    });
  }


  goToCategory(name: string): void {
    this.router.navigate(['/products'], { queryParams: { category: name } });
  }


  goToProduct(id: number): void {
    this.router.navigate(['/products', id]);
  }
}




