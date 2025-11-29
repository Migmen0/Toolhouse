// src/app/shared/service/alert.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface AlertMessage {
  id: number;
  type: 'success' | 'danger' | 'info' | 'warning';
  text: string;
}

@Injectable({ providedIn: 'root' })
export class AlertService {
  private alertsSubject = new BehaviorSubject<AlertMessage[]>([]);
  alerts$ = this.alertsSubject.asObservable();
  private counter = 0;

  show(type: AlertMessage['type'], text: string, duration = 5000) {
    const id = ++this.counter;
    const newAlert: AlertMessage = { id, type, text };

    const current = this.alertsSubject.getValue();
    this.alertsSubject.next([...current, newAlert]);

    if (duration > 0) {
      setTimeout(() => this.dismiss(id), duration);
    }
  }

  dismiss(id: number) {
    const current = this.alertsSubject.getValue();
    this.alertsSubject.next(current.filter(a => a.id !== id));
  }

  clearAll() {
    this.alertsSubject.next([]);
  }

  clear() {
    this.alertsSubject.next([]);
  }
}


