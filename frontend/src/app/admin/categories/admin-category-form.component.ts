// src/app/admin/categories/admin-category-form.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService, Category } from '../../core/services/category.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertService } from '../../shared/service/alert.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-admin-category-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-category-form.component.html',
  styleUrls: ['./admin-category-form.component.css']
})
export class AdminCategoryFormComponent implements OnInit {
  categoryForm!: FormGroup;
  categoryId?: number;
  loading = false;
  saving = false;
  error = '';


  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router,
    private alertService: AlertService
  ) {}


  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['']
    });


    this.categoryId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.categoryId) {
      this.loadCategory(this.categoryId);
    }
  }


  loadCategory(id: number): void {
    this.loading = true;
    this.categoryService.getById(id).subscribe({
      next: (category) => {
        this.categoryForm.patchValue(category);
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Error al cargar categoría:', err);
        this.error = '❌ Error al cargar la categoría seleccionada';
        this.loading = false;
      }
    });
  }


  save(): void {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      this.alertService.show('warning', '⚠️ Revisa los campos obligatorios');
      return;
    }


    this.saving = true;
    const data: Partial<Category> = this.categoryForm.value;


    const request = this.categoryId
      ? this.categoryService.update(this.categoryId, data)
      : this.categoryService.create(data);


    request.subscribe({
      next: () => {
        this.alertService.show('success', `✅ Categoría ${this.categoryId ? 'actualizada' : 'creada'} correctamente`);
        setTimeout(() => this.router.navigate(['/admin/categories']), 800);
      },
      error: (err) => {
        console.error('❌ Error al guardar categoría:', err);
        this.alertService.show('danger', err?.error?.message || '❌ Error al guardar la categoría');
        this.saving = false;
      }
    });
  }


  cancel(): void {
    this.router.navigate(['/admin/categories']);
  }
}




