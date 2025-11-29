import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AdminSidebarComponent } from '../admin-sidebar/admin-sidebar.component';


@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, AdminSidebarComponent, CommonModule],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent implements OnInit {
  isCollapsed = false;


  constructor(private router: Router) {}


  ngOnInit(): void {
    // ✅ Recuperar preferencia guardada
    const saved = localStorage.getItem('adminSidebarCollapsed');
    this.isCollapsed = saved === 'true';
  }


  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    // ✅ Guardar preferencia
    localStorage.setItem('adminSidebarCollapsed', String(this.isCollapsed));
  }


  goHome() {
    this.router.navigate(['/']);
  }


  logout() {
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']);
  }
}




