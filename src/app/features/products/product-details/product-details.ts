import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService, MAX_QUANTITY } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';
import { QuantitySelector } from '../../../shared/components/quantity-selector/quantity-selector';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, RouterLink, QuantitySelector],
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private readonly products = inject(ProductService);
  private readonly cart = inject(CartService);

  /** Bound from the `:id` route parameter. */
  readonly id = input.required<string>();

  protected readonly product = computed(() =>
    /^\d+$/.test(this.id()) ? this.products.getById(Number(this.id())) : undefined,
  );
  // Both reset whenever the route moves to another product.
  protected readonly quantity = linkedSignal({ source: this.id, computation: () => 1 });
  protected readonly message = linkedSignal({ source: this.id, computation: () => '' });
  protected readonly maxQuantity = MAX_QUANTITY;

  protected addToCart(productId: number, name: string): void {
    this.cart.add(productId, this.quantity());
    this.message.set(`Added ${this.quantity()} × ${name} to your cart.`);
  }
}
