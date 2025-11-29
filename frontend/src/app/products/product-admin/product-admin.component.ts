import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { CategoryService, Category } from '../../core/services/category.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-product-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-admin.component.html'
})
export class ProductAdminComponent implements OnInit {
  form!: FormGroup;
  categories: Category[] = []; // 🔹 Lista de categorías cargadas del backend
  imagePreview: string | null = null;
  loading = false;
  error = '';
  success = '';


  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private authService: AuthService,
    private categoryService: CategoryService,
    private router: Router
  ) {}


  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [0, Validators.required],
      stock: [0, Validators.required],
      sku: [''],
      categoryId: [null, Validators.required], // 🔸 Requerida
      image: [null]
    });


    // 🔹 Cargar categorías disponibles
    this.categoryService.getAll().subscribe({
      next: (data) => (this.categories = data),
      error: () => (this.error = '❌ No se pudieron cargar las categorías')
    });
  }


  onFileChange(event: any) {
    const file = event.target.files[0];
    this.form.patchValue({ image: file });


    const reader = new FileReader();
    reader.onload = () => (this.imagePreview = reader.result as string);
    reader.readAsDataURL(file);
  }


  submit() {
    if (!this.authService.hasRole('ADMIN')) {
      this.error = '🚫 No tienes permisos para agregar productos';
      return;
    }


    if (!this.form.valid) {
      this.error = '⚠️ Completa todos los campos obligatorios antes de continuar';
      return;
    }


    const formData = new FormData();
    const productData = {
      name: this.form.value.name,
      description: this.form.value.description,
      price: this.form.value.price,
      stock: this.form.value.stock,
      sku: this.form.value.sku,
      category: { id: this.form.value.categoryId } // 🔸 Enviar id de categoría seleccionada
    };


    formData.append('product', new Blob([JSON.stringify(productData)], { type: 'application/json' }));
    if (this.form.value.image) {
      formData.append('image', this.form.value.image);
    }


    this.loading = true;
    this.productService.uploadProduct(formData).subscribe({
      next: () => {
        this.success = '✅ Producto agregado correctamente';
        this.loading = false;
        this.router.navigate(['/products']);
      },
      error: (err) => {
        console.error('❌ Error al agregar producto:', err);
        this.error = '❌ Error al agregar el producto (verifica la categoría o la imagen)';
        this.loading = false;
      }
    });
  }
}




