import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { RouterModule } from '@angular/router';

import { CartComponent } from './cart.component';

@NgModule({
  imports: [
    CommonModule,
    CartComponent,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild([
      { path: '', component: CartComponent }
    ])
  ]
})
export class CartModule {}
