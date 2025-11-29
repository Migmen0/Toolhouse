// src/app/categories/category-detail/category-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService, Category } from '../../core/services/category.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-category-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-detail.component.html',
  styleUrls: ['./category-detail.component.css']
})
export class CategoryDetailComponent implements OnInit {
  category: Category | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.categoryService.getById(id).subscribe({
      next: (cat) => {
        this.category = cat;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  goBack() {
    this.router.navigate(['/categories']);
  }
}
