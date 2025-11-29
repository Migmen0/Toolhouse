// src/app/shared/components/navbar/navbar.component.ts
import { Component, OnInit, HostBinding } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { CommonModule, DatePipe, AsyncPipe } from '@angular/common';
import { CartService } from '../../../cart/cart.service';
import { NotificationService, Notification } from '../../../core/services/notification.service';
import { AuthService, User } from '../../../core/services/auth.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  imports: [
    CommonModule,
    RouterModule,
    DatePipe,
    AsyncPipe
  ],
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isLoggedIn$: Observable<boolean>;
  user$: Observable<User | null>;
  cartCount$: Observable<number>;
  notifications: Notification[] = [];

  currentTheme: 'light' | 'dark' = 'light';

  // 🔥 Binding del tema directamente al atributo data-theme del <html>
  @HostBinding('class.dark-mode') darkMode = false;

  constructor(
    private auth: AuthService,
    private cartService: CartService,
    private notificationService: NotificationService,
    private themeService: ThemeService,
    private router: Router
  ) {
    this.isLoggedIn$ = this.auth.isLoggedIn$();
    this.user$ = this.auth.user$();
    this.cartCount$ = this.cartService.count$;
  }

  ngOnInit(): void {
    // 🔔 Suscripción a notificaciones
    this.notificationService.getNotifications$().subscribe(list => {
      this.notifications = list;
    });

    // 🌙 Cargar tema actual desde ThemeService
    this.currentTheme = this.themeService.getTheme();
    this.applyTheme(this.currentTheme);
  }

  // ✅ Verifica rol de usuario
  hasRole(user: User | null, role: string): boolean {
    if (!user || !user.roles) return false;
    return user.roles.some(r => r.toUpperCase().includes(role.toUpperCase()));
  }

  // 🔢 Notificaciones no leídas
  unreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  // 🚪 Cerrar sesión
  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  // 🌗 Cambiar tema visual
  toggleTheme(): void {
    this.themeService.toggleTheme();
    this.currentTheme = this.themeService.getTheme();
    this.applyTheme(this.currentTheme);
  }

  // 🧩 Aplica el tema al <html>
  private applyTheme(theme: 'light' | 'dark'): void {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    this.darkMode = theme === 'dark';
  }

  // ➕ Crear producto (ADMIN)
  goToCreateProduct(): void {
    this.router.navigate(['/products/new']);
  }
}


