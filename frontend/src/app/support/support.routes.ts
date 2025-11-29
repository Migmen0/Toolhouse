import { Routes } from '@angular/router';
import { SupportListComponent } from './support-list/support-list.component';
import { SupportDetailComponent } from './support-detail/support-detail.component';
import { SupportCreateComponent } from './support-create/support-create.component';

export const SUPPORT_ROUTES: Routes = [
  { path: '', component: SupportListComponent },
  { path: 'create', component: SupportCreateComponent },
  { path: ':id', component: SupportDetailComponent },
];


