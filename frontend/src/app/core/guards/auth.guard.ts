// src/app/core/guards/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean | UrlTree {
    const isAuth = this.auth.isAuthenticated();

    if (isAuth) {
      return true;
    }

    console.warn('[AuthGuard] Usuario no autenticado, redirigiendo a /login');
    return this.router.parseUrl('/login');
  }
}


