import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../shared/models/product.model';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  private readonly cart = inject(CartService);
  private timer?: ReturnType<typeof setTimeout>;

  protected readonly products = inject(ProductService).getAll();
  protected readonly message = signal('');

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected add(product: Product): void {
    this.cart.add(product.id);
    this.message.set(`${product.name} added to your cart.`);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.message.set(''), 2500);
  }
}
