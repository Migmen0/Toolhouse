// src/app/admin/users/admin-users.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { UserListComponent } from './user-list.component';
import { UserDetailComponent } from './user-detail.component';
import { AdminUsersRoutingModule } from './admin-users-routing.module';

@NgModule({

  imports: [
    CommonModule,
    FormsModule,
    UserListComponent,
    UserDetailComponent,
    ReactiveFormsModule,
    AdminUsersRoutingModule
  ]
})
export class AdminUsersModule {}
