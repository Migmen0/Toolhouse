// src/app/admin/products/admin-product-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService, Product } from '../../core/services/product.service';
import { AlertService } from '../../shared/service/alert.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-admin-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-product-list.component.html',
  styleUrls: ['./admin-product-list.component.css']
})
export class AdminProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';


  constructor(
    private productService: ProductService,
    private router: Router,
    private alertService: AlertService
  ) {}


  ngOnInit(): void {
    this.loadProducts();
  }


  loadProducts(): void {
    this.loading = true;
    this.error = '';
    this.productService.all().subscribe({
      next: (res) => {
        this.products = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Error al cargar productos:', err);
        this.error = '❌ Error al cargar productos. Inténtalo de nuevo.';
        this.loading = false;
      }
    });
  }


  createProduct(): void {
    this.router.navigate(['/admin/products/new']);
  }


  editProduct(id: number): void {
    this.router.navigate(['/admin/products', id, 'edit']);
  }


  deleteProduct(id: number): void {
    if (!confirm('🗑️ ¿Seguro que deseas eliminar este producto?')) return;
    this.loading = true;


    this.productService.delete(id).subscribe({
      next: () => {
        this.alertService.show('success', '✅ Producto eliminado correctamente');
        this.loadProducts();
      },
      error: (err) => {
        console.error('❌ Error al eliminar producto:', err);
        this.alertService.show('danger', '❌ No se pudo eliminar el producto');
        this.loading = false;
      }
    });
  }
}




