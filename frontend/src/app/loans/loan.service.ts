// src/app/loans/loan.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Loan {
  id: number;
  toolId: number;
  userId: number;
  startDate: string;
  endDate: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'RETURNED';
}

@Injectable({ providedIn: 'root' })
export class LoanService {
  private baseUrl = `${environment.apiBaseUrl}/api/loans`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Loan[]> {
    return this.http.get<Loan[]>(this.baseUrl);
  }

  getById(id: number): Observable<Loan> {
    return this.http.get<Loan>(`${this.baseUrl}/${id}`);
  }

  create(loan: Partial<Loan>): Observable<Loan> {
    return this.http.post<Loan>(this.baseUrl, loan);
  }

  update(id: number, loan: Partial<Loan>): Observable<Loan> {
    return this.http.put<Loan>(`${this.baseUrl}/${id}`, loan);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
