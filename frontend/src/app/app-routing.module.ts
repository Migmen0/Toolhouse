// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


// 📌 Auth
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './auth/reset-password/reset-password.component';
import { VerifyEmailComponent } from './auth/verify-email/verify-email.component';
import { OAuthCallbackComponent } from './auth/oauth-callback.component';


// 📌 Errores / acceso
import { ForbiddenComponent } from './shared/forbidden/forbidden.component';
import { NotFoundComponent } from './shared/not-found/not-found.component';


// 📌 Guards
import { AuthGuard } from './core/guards/auth.guard';
import { GuestGuard } from './core/guards/guest.guard';
import { RoleGuard } from './core/guards/role.guard';


// 📌 Rutas standalone
import { ADMIN_ROUTES } from './admin/admin.routes';
import { SUPPORT_ROUTES } from './support/support.routes';


// 🏠 Home
import { HomeComponent } from './home/home.component';


const routes: Routes = [
  // 🏠 Página principal pública
  { path: '', component: HomeComponent },


  // 🔑 Rutas públicas (solo invitados)
  { path: 'login', component: LoginComponent, canActivate: [GuestGuard] },
  { path: 'register', component: RegisterComponent, canActivate: [GuestGuard] },
  { path: 'forgot-password', component: ForgotPasswordComponent, canActivate: [GuestGuard] },
  { path: 'reset-password', component: ResetPasswordComponent, canActivate: [GuestGuard] },
  { path: 'verify-email', component: VerifyEmailComponent, canActivate: [GuestGuard] },
  { path: 'oauth2/callback', component: OAuthCallbackComponent },


  // 👤 Usuario
  {
    path: 'user',
    canActivate: [AuthGuard],
    loadChildren: () => import('./user/user.module').then(m => m.UserModule),
  },


  // 🛒 Productos (requiere login)
  {
    path: 'products',
    canActivate: [AuthGuard],
    loadChildren: () => import('./products/products.module').then(m => m.ProductsModule),
  },


  // 📂 Categorías
  {
    path: 'categories',
    canActivate: [AuthGuard],
    loadChildren: () => import('./categories/categories.module').then(m => m.CategoriesModule),
  },


  // 🧾 Órdenes
  {
    path: 'orders',
    canActivate: [AuthGuard],
    loadChildren: () => import('./orders/orders.module').then(m => m.OrdersModule),
  },


  // 🛒 Carrito
  {
    path: 'cart',
    canActivate: [AuthGuard],
    loadChildren: () => import('./cart/cart.module').then(m => m.CartModule),
  },


  // 🎫 Soporte (standalone)
  {
    path: 'support',
    canActivate: [AuthGuard],
    children: SUPPORT_ROUTES,
  },


  // 🔐 Administración (solo admin)
  {
    path: 'admin',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN'] },
    children: ADMIN_ROUTES,
  },


  // 🔔 Notificaciones
  {
    path: 'notifications',
    canActivate: [AuthGuard],
    loadChildren: () => import('./notifications/notifications.module').then(m => m.NotificationsModule),
  },


  // 💳 Checkout
  {
    path: 'checkout',
    canActivate: [AuthGuard],
    loadChildren: () => import('./checkout/checkout.module').then(m => m.CheckoutModule),
  },


  // 🚫 Acceso denegado
  { path: 'forbidden', component: ForbiddenComponent },


  // 🛑 Página no encontrada
  { path: '**', component: NotFoundComponent },
];


@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}




