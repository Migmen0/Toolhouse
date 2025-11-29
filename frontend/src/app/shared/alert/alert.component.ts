// src/app/shared/alert/alert.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="message" class="alert" [ngClass]="{'alert-success': type==='success', 'alert-danger': type==='error'}">
      {{ message }}
    </div>
  `,
  styles: [`
    .alert { padding: 1rem; border-radius: 5px; margin: 10px 0; }
    .alert-success { background-color: #d4edda; color: #155724; }
    .alert-danger { background-color: #f8d7da; color: #721c24; }
  `]
})
export class AlertComponent {
  @Input() message: string = '';
  @Input() type: 'success' | 'error' = 'success';
}


