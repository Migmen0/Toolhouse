import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { NotificationsListComponent } from './notifications-list/notifications-list.component';

const routes: Routes = [
  { path: '', component: NotificationsListComponent }
];

@NgModule({

  imports: [CommonModule, RouterModule.forChild(routes), NotificationsListComponent]
})
export class NotificationsModule {}
