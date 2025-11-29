// src/app/admin/users/user-list.component.ts
import { Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user.model';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  loading = false;
  error = '';
  searchTerm = '';

  constructor(
    private userService: UserService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = '';

    this.userService.getAll().subscribe({
      next: (data) => {
        this.users = data;
        this.filteredUsers = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || '❌ Error al cargar usuarios';
        this.loading = false;
      }
    });
  }

  filterUsers(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredUsers = this.users.filter(
      u =>
        u.username.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term)
    );
  }

  makeAdmin(userId: number): void {
    if (!confirm('⚠️ ¿Seguro que quieres dar permisos de ADMIN a este usuario?')) return;

    this.userService.makeAdmin(userId).subscribe({
      next: () => {
        this.alertService.show('success', '✅ Usuario promovido a ADMIN');
        this.loadUsers();
      },
      error: (err) =>
        this.alertService.show('danger', err?.error?.message || '❌ Error al actualizar usuario')
    });
  }

  deleteUser(userId: number): void {
    if (!confirm('🗑️ ¿Seguro que quieres eliminar este usuario de forma permanente?')) return;

    this.userService.deleteUser(userId).subscribe({
      next: () => {
        this.alertService.show('success', '✅ Usuario eliminado correctamente');
        this.loadUsers();
      },
      error: (err) =>
        this.alertService.show('danger', err?.error?.message || '❌ Error al eliminar usuario')
    });
  }

  toggleEnabled(user: User): void {
    const action = user.enabled
      ? this.userService.disableUser(user.id)
      : this.userService.enableUser(user.id);

    action.subscribe({
      next: () => {
        this.alertService.show(
          'info',
          `✅ Usuario ${user.enabled ? 'deshabilitado' : 'habilitado'} correctamente`
        );
        this.loadUsers();
      },
      error: (err) =>
        this.alertService.show('danger', err?.error?.message || '❌ Error al cambiar estado del usuario')
    });
  }

  trackByUserId(index: number, user: User): number {
    return user.id;
  }
}


