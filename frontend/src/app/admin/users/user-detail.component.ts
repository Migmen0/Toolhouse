// src/app/admin/users/user-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user.model';
import { AlertService } from '../../shared/service/alert.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent implements OnInit {
  user: User | null = null;
  loading = false;
  error = '';

  allRoles: string[] = ['USER', 'ADMIN'];
  selectedRoles: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadUser(id);
    } else {
      this.error = '❌ ID inválido';
    }
  }

  loadUser(id: number): void {
    this.loading = true;
    this.error = '';
    this.userService.getById(id).subscribe({
      next: (data) => {
        this.user = data;
        this.selectedRoles = [...(data.roles || [])];
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || '❌ Error al cargar usuario';
        this.loading = false;
      }
    });
  }

  toggleRole(role: string): void {
    this.selectedRoles = this.selectedRoles.includes(role)
      ? this.selectedRoles.filter(r => r !== role)
      : [...this.selectedRoles, role];
  }

  saveRoles(): void {
    if (!this.user) return;
    this.userService.updateRoles(this.user.id, this.selectedRoles).subscribe({
      next: (updated) => {
        this.user = updated;
        this.alertService.show('success', '✅ Roles actualizados correctamente');
      },
      error: (err) =>
        this.alertService.show('danger', err?.error?.message || '❌ Error al actualizar roles')
    });
  }

  toggleEnabled(): void {
    if (!this.user) return;

    const action = this.user.enabled
      ? this.userService.disableUser(this.user.id)
      : this.userService.enableUser(this.user.id);

    action.subscribe({
      next: () => {
        this.alertService.show(
          'info',
          this.user?.enabled ? '🚫 Usuario deshabilitado' : '✅ Usuario habilitado'
        );

        if (this.user){
          this.loadUser(this.user.id);
        }

      },
      error: (err) =>
        this.alertService.show('danger', err?.error?.message || '❌ Error al cambiar estado')
    });
  }

  goBack(): void {
    this.router.navigate(['/admin/users']);
  }
}


