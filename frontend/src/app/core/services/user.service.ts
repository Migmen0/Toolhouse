// src/app/core/services/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { User, ApiMessage } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private base = `${environment.apiBaseUrl}/api/users`;
  private apiUrl: string | undefined;

  constructor(private http: HttpClient) {}

  // 📌 Perfil propio
  me(): Observable<User> {
    return this.http.get<User>(`${this.base}/me`);
  }

  updateMe(data: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.base}/me`, data);
  }

  changePassword(data: { currentPassword: string; newPassword: string; confirmPassword: string }): Observable<ApiMessage> {
    return this.http.put<ApiMessage>(`${this.base}/me/password`, data);
  }

  // 📌 Administración (solo ADMIN)
  all(): Observable<User[]> {
    return this.http.get<User[]>(`${this.base}/all`);
  }

  getById(id: number): Observable<User> {
    return this.http.get<User>(`${this.base}/${id}`);
  }

  makeAdmin(id: number): Observable<ApiMessage> {
    return this.http.post<ApiMessage>(`${this.base}/make-admin/${id}`, {});
  }

  updateRoles(id: number, roles: string[]): Observable<User> {
    return this.http.put<User>(`${this.base}/${id}/roles`, roles);
  }

  enableUser(id: number): Observable<ApiMessage> {
    return this.http.put<ApiMessage>(`${this.base}/${id}/enable`, {});
  }

  disableUser(id: number): Observable<ApiMessage> {
    return this.http.put<ApiMessage>(`${this.base}/${id}/disable`, {});
  }

  deleteUser(id: number): Observable<ApiMessage> {
    return this.http.delete<ApiMessage>(`${this.base}/delete/${id}`);
  }

  getAll() {
    return this.http.get<any[]>(`${this.apiUrl}/users`);
  }
}
