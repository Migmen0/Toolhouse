// ✅ src/app/orders/checkout/checkout.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../cart/cart.service';
import { OrderService, CreateOrderRequest } from '../../core/services/order.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  total = 0;
  loading = false;
  error = '';
  success = false;

  // ✅ Datos del formulario
  address = '';
  phone = '';
  paymentMethod = '';
  notes = '';

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getItems();
    this.total = this.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

  placeOrder(): void {
    if (!this.address.trim()) {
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
    if (this.cartItems.length === 0) {
      this.error = '⚠️ Tu carrito está vacío';
      return;
    }

    this.error = '';
    this.loading = true;

    const payload: CreateOrderRequest = {
      address: this.address,
      phone: this.phone,
      paymentMethod: this.paymentMethod,
      notes: this.notes
    };

    this.orderService.createOrder(payload).subscribe({
      next: (order) => {
        this.cartService.clear();
        this.loading = false;
        this.success = true;
        this.router.navigate(['/orders', order.id]);
      },
      error: () => {
        this.error = '❌ Error al procesar la orden';
        this.loading = false;
      }
    });
  }
}


