// src/app/auth/reset-password/reset-password.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  token = '';
  newPassword = '';
  confirmPassword = '';
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private alert: AlertService
  ) {}

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
    if (!this.token) {
      this.alert.show('danger', 'Token no válido o expirado.');
    }
  }

  onSubmit() {
    if (!this.newPassword || !this.confirmPassword) {
      this.alert.show('danger', 'Debes completar todos los campos');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.alert.show('danger', 'Las contraseñas no coinciden');
      return;
    }

    this.loading = true;
    this.alert.clear();

    this.auth.resetPassword(this.token, this.newPassword).subscribe({
      next: (res) => {
        this.alert.show('success', res.message || '✅ Contraseña restablecida correctamente');
        this.loading = false;

        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.alert.show('danger', err?.error?.message || '❌ Error al restablecer la contraseña');
        this.loading = false;
      }
    });
  }
}
