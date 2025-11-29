// ✅ src/app/orders/checkout/checkout.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../cart/cart.service';
import { OrderService, CreateOrderRequest } from '../core/services/order.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  items: CartItem[] = [];
  total = 0;
  loading = false;
  error = '';

  // Datos del formulario
  shippingAddress = '';
  phone = '';
  paymentMethod = '';
  notes = '';

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(items => (this.items = items));
    this.cartService.total$.subscribe(total => (this.total = total));
  }

  confirmCheckout(): void {
    if (this.items.length === 0) {
      this.error = '⚠️ Tu carrito está vacío';
      return;
    }

    if (!this.shippingAddress.trim()) {
      this.error = '⚠️ Debes ingresar una dirección de envío';
      return;
    }

    if (!this.phone.trim()) {
      this.error = '⚠️ Debes ingresar un número de teléfono';
      return;
    }

    if (!this.paymentMethod.trim()) {
      this.error = '⚠️ Debes seleccionar un método de pago';
      return;
    }

    this.loading = true;

    const payload: CreateOrderRequest = {
      address: this.shippingAddress,
      phone: this.phone,
      paymentMethod: this.paymentMethod,
      notes: this.notes,

    };

    this.orderService.createOrder(payload).subscribe({
      next: (order) => {
        if (!order || !order.id) {
          this.error = '⚠️ No se pudo crear la orden';
          this.loading = false;
          return;
        }

        this.cartService.clearCart();
        this.router.navigate(['/orders', order.id]);
      },
      error: () => {
        this.error = '❌ Error al procesar la orden';
        this.loading = false;
      }
    });
  }
}


