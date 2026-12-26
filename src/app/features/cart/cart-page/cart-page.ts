import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService, MAX_QUANTITY } from '../../../core/services/cart.service';
import { QuantitySelector } from '../../../shared/components/quantity-selector/quantity-selector';

@Component({
  selector: 'app-cart-page',
  imports: [CurrencyPipe, RouterLink, QuantitySelector],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.scss',
})
export class CartPage {
  protected readonly cart = inject(CartService);
  protected readonly maxQuantity = MAX_QUANTITY;
}
