// src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, tap, BehaviorSubject, of, switchMap, catchError } from 'rxjs';

export interface AuthResponse {
  token: string;
  tokenType?: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  roles: string[];
  verified: boolean;
  enabled: boolean;
  pictureUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseAuth = `${environment.apiBaseUrl}/api/auth`;
  private baseUsers = `${environment.apiBaseUrl}/api/users`;

  // clave unificada para el token en localStorage
  private readonly TOKEN_KEY = 'token';

  private loggedIn$ = new BehaviorSubject<boolean>(this.hasToken());
  private currentUser$ = new BehaviorSubject<User | null>(null);

  constructor(private http: HttpClient) {
    // Si hay token al iniciar, intentamos precargar el perfil
    if (this.hasToken()) {
      // No lanzamos error si falla la carga inicial; solo limpiamos y seguimos
      this.getProfile(true).subscribe({
        next: (user) => this.currentUser$.next(user),
        error: (err) => {
          console.warn('[AuthService] No se pudo cargar el perfil: ', err?.message || err);
          if ((err as any)?.status === 401) {
            this.logout();
          }
        },
      });
    }
  }

  // ========================================================
  // Autenticación
  // ========================================================
  login(username: string, password: string): Observable<User> {
    return this.http.post<AuthResponse>(`${this.baseAuth}/login`, { username, password }).pipe(
      tap((res) => {
        console.log('[AuthService] Respuesta del backend:', res);

        // backend devuelve "token"
        const token = (res as any).token || (res as any).jwt || null;
        if (!token) {
          console.error('[AuthService] No se recibió token del backend');
          throw new Error('No token received');
        }

        // Guarda el token y marca login
        localStorage.setItem(this.TOKEN_KEY, token);
        console.log('[AuthService] Token guardado:', token);
        this.loggedIn$.next(true);
      }),
      // Carga perfil *después* de haber guardado el token.
      switchMap(() =>
        this.getProfile(true).pipe(
          tap((user) => {
            console.log('[AuthService] Perfil cargado:', user);
          })
        )
      ),
      catchError((err) => {
        console.error('[AuthService] Error en login:', err);
        throw err;
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.loggedIn$.next(false);
    this.currentUser$.next(null);
  }

  // ========================================================
  // Perfil de usuario
  // ========================================================
  getProfile(forceReload = false): Observable<User> {
    if (!forceReload && this.currentUser$.value) {
      return of(this.currentUser$.value as User);
    }

    return this.http.get<User>(`${this.baseUsers}/me`).pipe(
      tap((user) => {
        this.currentUser$.next(user);
      }),
      catchError((err) => {
        console.error('[AuthService] Error al cargar perfil', err);
        // No hacemos logout automático forzado si la llamada la hizo otro flujo,
        // pero en caso de error de autenticación limpiaremos.
        if ((err as any)?.status === 401) {
          this.logout();
        }
        throw err;
      })
    );
  }

  updateProfile(data: { username: string; email: string; pictureUrl?: string }) {
    return this.http.put<User>(`${this.baseUsers}/me`, data).pipe(
      tap((updated) => this.currentUser$.next(updated))
    );
  }

  // ========================================================
  // Contraseña y registro
  // ========================================================
  changePassword(currentPassword: string, newPassword: string) {
    return this.http.post<{ message: string }>(
      `${this.baseUsers}/change-password`,
      { currentPassword, newPassword }
    );
  }

  register(data: RegisterRequest): Observable<{ status: string; message: string }> {
    return this.http.post<{ status: string; message: string }>(
      `${this.baseAuth}/register`,
      data
    );
  }

  forgotPassword(email: string) {
    const params = new HttpParams().set('email', email);
    return this.http.post<{ status: string; message: string }>(
      `${this.baseAuth}/forgot-password`,
      null,
      { params }
    );
  }

  resetPassword(token: string, newPassword: string) {
    const params = new HttpParams().set('token', token).set('newPassword', newPassword);
    return this.http.post<{ status: string; message: string }>(
      `${this.baseAuth}/reset-password`,
      null,
      { params }
    );
  }

  verifyEmail(token: string) {
    const params = new HttpParams().set('token', token);
    return this.http.get<{ status: string; message: string }>(
      `${this.baseAuth}/verify-email`,
      { params }
    );
  }

  // ========================================================
  // Estado y roles
  // ========================================================
  private hasToken(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return this.hasToken();
  }

  isLoggedIn$(): Observable<boolean> {
    return this.loggedIn$.asObservable();
  }

  user$(): Observable<User | null> {
    return this.currentUser$.asObservable();
  }

  // ✅ Método solicitado: devuelve el usuario actual sincrónicamente
  currentUserValue(): User | null {
    return this.currentUser$.value;
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getRoles(): string[] {
    return this.currentUser$.value?.roles || [];
  }

  hasRole(role: string): boolean {
    const roles = this.getRoles().map((r) => r.replace(/^ROLE_/, '').toUpperCase());
    return roles.includes(role.replace(/^ROLE_/, '').toUpperCase());
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn();
  }
}
