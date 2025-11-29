// src/app/core/guards/admin.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';


@Injectable({
  providedIn: 'root'
})
export class adminGuard implements CanActivate {


  constructor(private auth: AuthService, private router: Router) {}


  canActivate(): boolean | UrlTree {
    const isAuthenticated = this.auth.isAuthenticated();
    const isAdmin = this.auth.hasRole('ADMIN');


    if (isAuthenticated && isAdmin) {
      return true;
    }
    return this.router.createUrlTree(['/forbidden']);
  }
}




