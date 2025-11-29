import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface AdminStats {
  users: number;
  products: number;
  orders: number;
  support: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminStatsService {
  private apiUrl = '/api/admin/stats';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene métricas generales del dashboard admin
   */
  getStats(): Observable<AdminStats> {
    return this.http.get<AdminStats>(this.apiUrl).pipe(
      map(res => ({
        users: res.users ?? 0,
        products: res.products ?? 0,
        orders: res.orders ?? 0,
        support: res.support ?? 0
      }))
    );
  }
}


