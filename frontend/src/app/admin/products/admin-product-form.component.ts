// src/app/admin/products/admin-product-form.component.ts
import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService, Product } from '../../core/services/product.service';
import { CategoryService, Category } from '../../core/services/category.service';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-admin-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-product-form.component.html',
  styleUrls: ['./admin-product-form.component.css']
})
export class AdminProductFormComponent implements OnInit {
  productForm!: FormGroup;
  categories: Category[] = [];
  productId?: number;
  loading = false;
  saving = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private alertService: AlertService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadCategories();

    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.productId) {
      this.loadProduct(this.productId);
    }
  }

  private buildForm(): void {
    this.productForm = this.fb.group({
      sku: ['', Validators.required],
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      categoryId: [null, Validators.required]
    });
  }

  private loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (cats) => (this.categories = cats),
      error: () => (this.error = '❌ Error al cargar categorías')
    });
  }

  private loadProduct(id: number): void {
    this.loading = true;
    this.productService.getById(id).subscribe({
      next: (product) => {
        this.productForm.patchValue({
          sku: product.sku,
          name: product.name,
          description: product.description,
          price: product.price,
          stock: product.stock,
          categoryId: product.category?.id || null
        });
        this.loading = false;
      },
      error: () => {
        this.alertService.show('danger', '❌ Error al cargar el producto');
        this.loading = false;
      }
    });
  }

  save(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      this.alertService.show('warning', '⚠️ Revisa los campos del formulario');
      return;
    }

    this.saving = true;

    const productData: Partial<Product> = {
      ...this.productForm.value,
      category: { id: this.productForm.value.categoryId }
    };

    const request = this.productId
      ? this.productService.update(this.productId, productData)
      : this.productService.create(productData);

    request.subscribe({
      next: () => {
        this.alertService.show('success', '✅ Producto guardado correctamente');
        this.router.navigate(['/admin/products']);
      },
      error: (err) => {
        this.alertService.show('danger', err?.error?.message || '❌ Error al guardar el producto');
        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/admin/products']);
  }
}


