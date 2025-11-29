// src/app/categories/category-form/category-form.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CategoryService, Category } from '../../core/services/category.service';
import {CommonModule} from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css']
})
export class CategoryFormComponent implements OnInit {
  form!: FormGroup;
  editing = false;
  categoryId!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editing = true;
      this.categoryId = +id;
      this.categoryService.getById(this.categoryId).subscribe((cat) =>
        this.form.patchValue(cat)
      );
    }
  }

  save() {
    if (this.form.invalid) return;

    const data: Category = this.form.value;

    if (this.editing) {
      this.categoryService.update(this.categoryId, data).subscribe(() => {
        this.router.navigate(['/categories']);
      });
    } else {
      this.categoryService.create(data).subscribe(() => {
        this.router.navigate(['/categories']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/categories']);
  }
}
