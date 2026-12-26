import { Injectable, inject, signal } from '@angular/core';
import { Order } from '../../shared/models/order.model';
import { CartService } from './cart.service';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'minishop.lastOrder';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly cart = inject(CartService);
  private readonly storage = inject(StorageService);

  private readonly latest = signal<Order | null>(this.restore());
  readonly latestOrder = this.latest.asReadonly();

  /** Simulates an order: nothing is sent anywhere. Returns null when the cart is empty. */
  placeOrder(customerName: string): Order | null {
    const lines = this.cart.lines();
    if (lines.length === 0) {
      return null;
    }

    const order: Order = {
      reference: `DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: customerName.trim(),
      items: lines.map(({ product, quantity, subtotal }) => ({
        name: product.name,
        quantity,
        subtotal,
      })),
      total: this.cart.total(),
      createdAt: new Date().toISOString(),
    };

    this.latest.set(order);
    this.storage.write(STORAGE_KEY, order);
    this.cart.clear();
    return order;
  }

  private restore(): Order | null {
    const stored = this.storage.read(STORAGE_KEY) as Partial<Order> | null;
    return typeof stored?.reference === 'string' &&
      typeof stored.customerName === 'string' &&
      typeof stored.total === 'number' &&
      Array.isArray(stored.items)
      ? (stored as Order)
      : null;
  }
}
