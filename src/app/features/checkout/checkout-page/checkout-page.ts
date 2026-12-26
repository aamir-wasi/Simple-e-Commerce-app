import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { OrderService } from '../../../core/services/order.service';

/** Like `Validators.required`, but also rejects whitespace-only input. */
function notBlank(control: AbstractControl<string>): ValidationErrors | null {
  return control.value.trim() ? null : { required: true };
}

@Component({
  selector: 'app-checkout-page',
  imports: [CurrencyPipe, ReactiveFormsModule, RouterLink],
  templateUrl: './checkout-page.html',
})
export class CheckoutPage {
  private readonly orders = inject(OrderService);
  private readonly router = inject(Router);
  protected readonly cart = inject(CartService);

  protected readonly placing = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    fullName: ['', notBlank],
    email: ['', [notBlank, Validators.email]],
    phone: ['', notBlank],
    address: ['', notBlank],
  });

  protected showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  protected placeOrder(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Set before the cart is cleared so the empty-cart view does not flash.
    this.placing.set(true);
    if (this.orders.placeOrder(this.form.controls.fullName.value)) {
      void this.router.navigate(['/order-confirmation']);
    } else {
      this.placing.set(false);
    }
  }
}
