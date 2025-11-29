// src/app/user/profile/profile-edit.component.ts
import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../core/services/auth.service';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-edit.component.html'
})
export class ProfileEditComponent implements OnInit {
  succes?: string;
  error?: string;
  user: User | null = null;
  loading = true;
  saving = false;
  message = '';


  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.auth.getProfile(true).subscribe({
      next: (u) => {
        this.user = { ...u }; // Copia para edición
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || '❌ No se pudo cargar el perfil';
        this.loading = false;
      }
    });
  }

  save(): void {
    if (!this.user) return;

    this.saving = true;
    this.auth.updateProfile({
      username: this.user.username,
      email: this.user.email
      // pictureUrl se agregará después
    }).subscribe({
      next: (updated) => {
        this.message = '✅ Perfil actualizado correctamente';
        this.error = '';
        this.user = updated;
        this.saving = false;
      },
      error: (err) => {
        this.error = err?.error?.message || '❌ Error al actualizar perfil';
        this.message = '';
        this.saving = false;
      }
    });
  }
}
