// src/app/core/guards/guest.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class GuestGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean | UrlTree {
    try {
      const isAuth = this.auth.isAuthenticated();

      // 🔹 Si ya está logueado, lo mandamos al dashboard
      if (isAuth) {
        console.warn('[GuestGuard] Usuario autenticado → redirigiendo a /dashboard');
        return this.router.parseUrl('/dashboard');
      }

      // 🔹 Si no está logueado, puede acceder al login, registro, etc.
      return true;
    } catch (err) {
      console.error('[GuestGuard Error]', err);
      return true; // En caso de error, no bloquear el acceso
    }
  }
}
