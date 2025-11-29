// src/app/user/profile/profile.component.ts
import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { AuthService, User } from '../../core/services/auth.service';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  form!: FormGroup;
  success?: string;
  error?: string;
  loading = true;
  saving = false;

  constructor(
    private auth: AuthService,
    private fb: FormBuilder,
    private alert: AlertService
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  private initForm(u: User) {
    this.form = this.fb.group({
      username: [u.username, [Validators.required, Validators.minLength(3)]],
      email: [u.email, [Validators.required, Validators.email]]
    });
  }

  loadProfile() {
    this.loading = true;
    this.auth.getProfile(true).subscribe({
      next: (u: User) => {
        this.user = u;
        this.initForm(u);
        this.loading = false;
      },
      error: (err: any) => {
        this.loading = false;
        this.alert.show('danger', err?.error?.message || '❌ No se pudo cargar el perfil');
      }
    });
  }

  save() {
    if (!this.form.valid) return;

    this.saving = true;

    this.auth.updateProfile(this.form.value).subscribe({
      next: (updated: User) => {
        this.user = updated;
        this.form.setValue({
          username: updated.username,
          email: updated.email
        });
        this.saving = false;
        this.alert.show('success', '✅ Perfil actualizado correctamente');
      },
      error: (err: any) => {
        this.saving = false;
        this.alert.show('danger', err?.error?.message || '❌ Error al actualizar perfil');
      }
    });
  }
}
