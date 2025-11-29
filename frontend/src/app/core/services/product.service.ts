// src/app/core/services/product.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import {EMPTY, expand, Observable, reduce} from 'rxjs';
import { map } from 'rxjs/operators';

export interface Product {
  id: number;
  sku: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl?: string | null;
  category?: { id: number; name: string };
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private baseUrl = `${environment.apiBaseUrl}/api/products`;

  constructor(private http: HttpClient) {}




  all(): Observable<Product[]> {
    const fetchPage = (page: number, size: number): Observable<Product[]> => {
      return this.http.get<any>(`${this.baseUrl}?page=${page}&size=${size}`).pipe(
        map((res) => res.content || [])
      );
    };

    // Traer todas las páginas hasta el final
    return fetchPage(0, 20).pipe(
      expand((products, i) =>
        products.length === 20 ? fetchPage(i + 1, 20) : EMPTY
      ),
      reduce<Product[], Product[]>((acc, val) =>  acc.concat(val), [])
    );
  }







  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }

  create(product: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(this.baseUrl, product);
  }

  update(id: number, product: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/${id}`, product);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  uploadProduct(formData: FormData): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/upload`, formData);
  }


}
