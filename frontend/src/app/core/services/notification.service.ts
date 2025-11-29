// src/app/core/services/notification.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Client, over } from 'stompjs';
import SockJS from 'sockjs-client';

export interface Notification {
  id: number;
  recipient: string;
  message: string;
  type: 'ORDER' | 'PAYMENT' | 'SHIPPING' | 'REFUND' | 'GENERAL' | 'SUPPORT';
  read: boolean;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private baseUrl = `${environment.apiBaseUrl}/api/notifications`;

  private stompClient?: Client;
  private connected = false;

  private notifications$ = new BehaviorSubject<Notification[]>([]);

  constructor(private http: HttpClient) {}

  // 📌 Conectar al WebSocket
  connect(username: string) {
    if (this.connected) return;

    const socket = new SockJS(`${environment.apiBaseUrl}/ws`);
    this.stompClient = over(socket);

    this.stompClient.connect({}, () => {
      this.connected = true;

      this.stompClient?.subscribe(
        `/topic/notifications/${username}`,
        (message) => {
          if (message.body) {
            const notification: Notification = JSON.parse(message.body);
            this.notifications$.next([notification, ...this.notifications$.value]);
          }
        }
      );
    });
  }

  // 📌 Desconectar WebSocket
  disconnect() {
    if (this.stompClient && this.connected) {
      this.stompClient.disconnect(() => {
        this.connected = false;
      });
    }
  }

  // 📌 Observable de notificaciones en tiempo real
  getNotifications$(): Observable<Notification[]> {
    return this.notifications$.asObservable();
  }

  // 📋 Cargar notificaciones del backend (REST)
  loadAll(): void {
    this.http.get<Notification[]>(`${this.baseUrl}/my`).subscribe((data) => {
      this.notifications$.next(data);
    });
  }

  // 📋 Obtener no leídas
  getUnread(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.baseUrl}/my/unread`);
  }

  // ✅ Marcar como leída
  markAsRead(id: number): Observable<Notification> {
    return this.http.put<Notification>(`${this.baseUrl}/${id}/read`, {});
  }

  // 🗑️ Eliminar
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
