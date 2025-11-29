// src/app/auth/login/login.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { AlertService } from '../../shared/service/alert.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  error: string | null = null;
  form: FormGroup;
  loading = false;


  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private alert: AlertService
  ) {
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', Validators.required]
    });
  }


  onSubmit() {
    this.error = null;
    if (this.form.invalid) return;


    this.loading = true;
    const { username, password } = this.form.value;


    this.auth.login(username, password).subscribe({
      next: () => {
        this.loading = false;
        this.alert.show('success', '✅ Bienvenido de nuevo');
        this.router.navigate(['/']); // 🏠 redirige al Home principal
      },
      error: (err) => {
        this.loading = false;
        this.alert.show('danger', err?.error?.message || 'Credenciales inválidas');
      }
    });
  }
}




