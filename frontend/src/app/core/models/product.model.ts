// src/app/core/models/product.model.ts
import { Category } from './category.model';

export interface Product {
  id: number;
  sku: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category?: Category;
}
