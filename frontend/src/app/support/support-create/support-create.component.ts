// src/app/support/support-create/support-create.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SupportService } from '../../core/services/support.service';
import { AlertService } from '../../shared/service/alert.service';

@Component({
  selector: 'app-support-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './support-create.component.html',
  styleUrls: ['./support-create.component.css']
})
export class SupportCreateComponent {
  form: FormGroup;
  loading = false;
  successVisible = false;
  errorVisible = false;


  constructor(
    private fb: FormBuilder,
    private supportService: SupportService,
    private router: Router,
    private alertService: AlertService
  ) {
    this.form = this.fb.group({
      subject: ['', [Validators.required, Validators.minLength(3)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.alertService.show('warning', '⚠️ Revisa los campos antes de enviar.');
      return;
    }

    // 🔹 Arreglo: aseguramos que el objeto enviado tenga exactamente las claves esperadas
    const ticketData = {
      subject: this.form.get('subject')?.value.trim(),
      message: this.form.get('message')?.value.trim()
    };

    this.loading = true;

    this.supportService.create(ticketData).subscribe({
      next: () => {
        this.loading = false;
        this.alertService.show('success', '✅ Ticket enviado correctamente.');
        // 🔄 Esperar antes de redirigir
        setTimeout(() => this.router.navigate(['/support']), 1000);
      },
      error: (err) => {
        console.error('❌ Error al crear ticket:', err);
        this.loading = false;

        // Mostramos error visual y log
        if (err.status === 400) {
          this.alertService.show('danger', '⚠️ Datos inválidos. Verifica el asunto y mensaje.');
        } else {
          this.alertService.show('danger', '❌ No se pudo crear el ticket. Intenta de nuevo.');
        }
      }
    });
  }
}


