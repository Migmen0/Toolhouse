// src/app/products/product-list/product-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../core/services/product.service';
import { CategoryService, Category } from '../../core/services/category.service';
import { CartService } from '../../cart/cart.service';
import { AlertService } from '../../shared/service/alert.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: Category[] = [];

  // 🔍 Filtros
  searchTerm: string = '';
  selectedCategoryId: number | null = null;
  minPrice: number | null = null;
  maxPrice: number | null = null;

  loading = true;
  error = '';

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cartService: CartService,
    private router: Router,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  onImageError(product: Product): void {
    product.imageUrl = undefined;
  }

  // 🔹 Cargar productos
  loadProducts(): void {
    this.loading = true;
    this.error = '';
    this.productService.all().subscribe({
      next: (res: Product[]) => {
        this.products = res;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = '❌ Error al cargar los productos. Inténtalo nuevamente.';
        this.loading = false;
      }
    });
  }

  // 🔹 Cargar categorías
  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (cats: Category[]) => {
        this.categories = cats;
      },
      error: () => {
        this.categories = [];
      }
    });
  }

  // ✅ Filtro combinado mejorado
  applyFilters(): void {
    const search = this.searchTerm.trim().toLowerCase();

    this.filteredProducts = this.products.filter((p) => {
      // búsqueda por nombre o descripción
      const matchesName =
        !search ||
        p.name?.toLowerCase().includes(search) ||
        p.description?.toLowerCase().includes(search);

      // 🔍 filtro de categoría robusto
      const categoryIdFromProduct =
        p.category?.id ?? (p as any).categoryId ?? null; // detecta ambas formas

      const matchesCategory =
        !this.selectedCategoryId || categoryIdFromProduct === this.selectedCategoryId;

      // filtro de precios
      const priceValue = Number(p.price ?? 0);
      const matchesPrice =
        (this.minPrice === null || priceValue >= this.minPrice) &&
        (this.maxPrice === null || priceValue <= this.maxPrice);

      return matchesName && matchesCategory && matchesPrice;
    });
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategoryId = null;
    this.minPrice = null;
    this.maxPrice = null;
    this.filteredProducts = [...this.products];
  }

  goToDetail(id: number): void {
    this.router.navigate(['/products', id]);
  }

  addToCart(product: Product): void {
    if (product.stock <= 0) {
      this.alertService.show('warning', '⚠️ Este producto está agotado.');
      return;
    }
    this.cartService.addItem({
      productId: product.id,
      productName: product.name,
      price: product.price ?? 0,
      quantity: 1
    });
    this.alertService.show('success', `✅ ${product.name} añadido al carrito`);
  }
}


