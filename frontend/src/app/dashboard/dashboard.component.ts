import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../core/services/auth.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  loading = true;
  user: User | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.auth.getProfile(true).subscribe({
      next: (user) => {
        this.user = user;
        this.loading = false;

        // 🚦 Redirección automática según rol
        if (user.roles.includes('ADMIN')) {
          this.router.navigate(['/admin/users']);
        } else {
          this.router.navigate(['/user/profile']);
        }
      },
      error: () => {
        this.loading = false;
        this.router.navigate(['/login']);
      }
    });
  }
}
