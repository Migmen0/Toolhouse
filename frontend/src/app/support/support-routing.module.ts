// src/app/support/support-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SupportListComponent } from './support-list/support-list.component';
import { SupportDetailComponent } from './support-detail/support-detail.component';
import { SupportCreateComponent } from './support-create/support-create.component';
import {CommonModule} from '@angular/common';

const routes: Routes = [
  { path: '', component: SupportListComponent },
  { path: 'new', component: SupportCreateComponent },
  { path: ':id', component: SupportDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class SupportRoutingModule {}


