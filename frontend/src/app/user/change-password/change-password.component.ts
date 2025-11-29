// src/app/user/change-password/change-password.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { AlertService } from '../../shared/service/alert.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent {
  form: FormGroup;
  success?: string; // ✅ corregido (antes 'succes')
  error?: string;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private alert: AlertService
  ) {
    this.form = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.invalid) return;

    const { currentPassword, newPassword, confirmPassword } = this.form.value;

    if (newPassword !== confirmPassword) {
      this.alert.show('warning', '⚠️ Las contraseñas nuevas no coinciden');
      return;
    }

    this.loading = true;

    this.auth.changePassword(currentPassword, newPassword).subscribe({
      next: (res) => {
        this.loading = false;
        this.success = res.message || '✅ Contraseña cambiada correctamente'; // ✅ ahora se usa success
        this.alert.show('success', this.success);
        this.form.reset();
        setTimeout(() => this.goToProfile(), 1500); // pequeño delay para ver el mensaje
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || '❌ Error al cambiar contraseña';
        this.alert.show('danger', this.error || '❌ Error desconocido');
      }
    });
  }

  goToProfile() {
    this.router.navigate(['/user/profile']);
  }
}


