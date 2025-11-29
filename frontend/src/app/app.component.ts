// src/app/app.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { CartService } from './cart/cart.service';
import { NotificationService } from './core/services/notification.service';
import { AuthService } from './core/services/auth.service';
import {CommonModule} from '@angular/common';
import {RouterOutlet} from '@angular/router';
import { AlertComponent} from './shared/alert/alert.component';
import { NavbarComponent} from './shared/components/navbar/navbar.component';
import {FooterComponent} from './shared/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent, AlertComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'ToolHouse Frontend';
  cartCount$: Observable<number>;
  private sub?: Subscription;

  constructor(
    private cartService: CartService,
    private notificationService: NotificationService,
    private auth: AuthService
  ) {
    this.cartCount$ = this.cartService.count$;
  }

  ngOnInit(): void {
    this.sub = this.auth.user$().subscribe(user => {
      if (user) {
        this.notificationService.connect(user.username);
        this.notificationService.loadAll();
      } else {
        this.notificationService.disconnect();
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.notificationService.disconnect();
  }
}
