// src/app/auth/forgot-password/forgot-password.component.ts
import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  email = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private alert: AlertService
  ) {}

  onSubmit() {
    if (!this.email) return;

    this.loading = true;
    this.alert.clear();

    this.auth.forgotPassword(this.email).subscribe({
      next: (res) => {
        this.alert.show('success', res.message || '✅ Enlace de recuperación enviado');
        this.loading = false;
        this.email = '';
      },
      error: (err) => {
        this.alert.show('danger', err?.error?.message || '❌ Error al solicitar recuperación');
        this.loading = false;
      }
    });
  }
}
