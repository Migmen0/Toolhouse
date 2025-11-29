// src/app/admin/support/admin-support.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AdminSupportRoutingModule } from './admin-support-routing.module';
import { AdminSupportListComponent } from './admin-support-list.component';
import { AdminSupportDetailComponent } from './admin-support-detail.component';

@NgModule({

  imports: [
    CommonModule,
    FormsModule,
    AdminSupportListComponent,
    AdminSupportDetailComponent,
    AdminSupportRoutingModule
  ]
})
export class AdminSupportModule {}
