// ✅ src/app/core/interceptors/jwt.interceptor.ts
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import {environment} from '../../../environments/environment';

export const jwtInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn
): Observable<HttpEvent<any>> => {
  const token = localStorage.getItem('token');

  // 🔹 No añadir token a rutas públicas
  const isAuthEndpoint =
    req.url.includes('/api/auth/login') ||
    req.url.includes('/api/auth/register') ||
    req.url.includes('/api/auth/verify-email') ||
    req.url.includes('/api/auth/forgot-password') ||
    req.url.includes('/api/auth/reset-password');

  if (isAuthEndpoint) {
    return next(req);
  }

  // 🔹 Añadir token si existe
  let modifiedReq = req;
  if (token) {
    modifiedReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
    if (!environment.production) {
      console.log('[jwtInterceptor] ✅ Añadiendo Authorization header para:', req.url);
    }
  } else if (!environment.production) {
    console.warn('[jwtInterceptor] ⚠️ No hay token en localStorage para:', req.url);
  }

  // 🔹 Manejo global de errores 401 (token expirado)
  return next(modifiedReq).pipe(
    catchError((err: any) => {
      if (err instanceof HttpErrorResponse && err.status === 401) {
        console.warn('[jwtInterceptor] ⚠️ Token inválido o expirado, eliminando...');
        localStorage.removeItem('token');
        // Opcional: puedes forzar un reload o redirigir a login
        // window.location.href = '/login';
      }
      return throwError(() => err);
    })
  );
};


