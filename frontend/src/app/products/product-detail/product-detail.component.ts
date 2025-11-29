// src/app/products/product-detail/product-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService, Product } from '../../core/services/product.service';
import { CartService } from '../../cart/cart.service';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadProduct(id);
    } else {
      this.error = '❌ ID de producto inválido';
      this.loading = false;
    }
  }

  loadProduct(id: number): void {
    this.productService.getById(id).subscribe({
      next: (res) => {
        this.product = res;
        this.loading = false;
      },
      error: () => {
        this.error = '❌ No se encontró el producto.';
        this.loading = false;
      }
    });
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

  goBack(): void {
    this.router.navigate(['/products']);
  }
}


