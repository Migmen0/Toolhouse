import { Component, OnInit } from '@angular/core';
import { NotificationService, Notification } from '../../core/services/notification.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-notifications-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications-list.component.html',
  styleUrls: ['./notifications-list.component.css']
})
export class NotificationsListComponent implements OnInit {
  notifications: Notification[] = [];

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.notificationService.getNotifications$().subscribe(list => {
      this.notifications = list;
    });
  }

  markAsRead(id: number) {
    this.notificationService.markAsRead(id).subscribe(() => {
      this.notificationService.loadAll();
    });
  }

  delete(id: number) {
    this.notificationService.delete(id).subscribe(() => {
      this.notificationService.loadAll();
    });
  }
}
