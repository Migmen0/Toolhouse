// ✅ src/app/cart/cart.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AuthService, User } from '../core/services/auth.service';

export interface CartItem {
  productId: number;
  productName: string;
  price: number;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartKey = 'cart_guest';
  private cartItems: CartItem[] = [];

  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  private countSubject = new BehaviorSubject<number>(0);
  private totalSubject = new BehaviorSubject<number>(0);

  cart$ = this.cartSubject.asObservable();
  count$ = this.countSubject.asObservable();
  total$ = this.totalSubject.asObservable();

  constructor(private authService: AuthService) {
    this.updateCartKey();
    this.loadCart();

    // 🔄 Cuando cambia el usuario → actualizar carrito del usuario correcto
    this.authService.user$().subscribe(() => {
      this.updateCartKey();
      this.loadCart();
    });
  }

  // ✅ Actualiza clave de almacenamiento según usuario actual
  private updateCartKey() {
    const user: User | null = this.authService.currentUserValue();
    const username = user?.username || 'guest';
    this.cartKey = `cart_${username}`;
  }

  private loadCart(): void {
    const saved = localStorage.getItem(this.cartKey);
    this.cartItems = saved ? JSON.parse(saved) : [];
    this.updateCartState();
  }

  private saveCart(): void {
    localStorage.setItem(this.cartKey, JSON.stringify(this.cartItems));
    this.updateCartState();
  }

  private updateCartState(): void {
    this.cartSubject.next([...this.cartItems]);
    this.updateCountAndTotal();
  }

  private updateCountAndTotal(): void {
    const count = this.cartItems.reduce((sum, i) => sum + i.quantity, 0);
    const total = this.cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    this.countSubject.next(count);
    this.totalSubject.next(total);
  }

  // ✅ API pública del carrito
  getItems(): CartItem[] {
    return [...this.cartItems];
  }

  addItem(item: CartItem): void {
    const existing = this.cartItems.find(i => i.productId === item.productId);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.cartItems.push(item);
    }
    this.saveCart();
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.cartItems.find(i => i.productId === productId);
    if (item) {
      item.quantity = quantity;
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        this.saveCart();
      }
    }
  }

  removeItem(productId: number): void {
    this.cartItems = this.cartItems.filter(i => i.productId !== productId);
    this.saveCart();
  }

  clearCart(): void {
    this.cartItems = [];
    this.saveCart();
  }

  getTotal(): number {
    return this.totalSubject.value;
  }

  // ✅ Limpieza rápida
  clear() {
    this.clearCart();
  }
}


