import { Injectable, computed, inject, signal } from '@angular/core';
import { CartItem, CartLine } from '../../shared/models/cart-item.model';
import { ProductService } from './product.service';
import { StorageService } from './storage.service';

export const MAX_QUANTITY = 99;
const STORAGE_KEY = 'minishop.cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly products = inject(ProductService);
  private readonly storage = inject(StorageService);

  private readonly items = signal<readonly CartItem[]>(this.restore());

  readonly lines = computed<CartLine[]>(() =>
    this.items().flatMap(({ productId, quantity }) => {
      const product = this.products.getById(productId);
      if (!product) {
        return [];
      }
      // Multiply in cents to avoid floating point drift.
      const subtotal = (Math.round(product.price * 100) * quantity) / 100;
      return [{ product, quantity, subtotal }];
    }),
  );

  readonly itemCount = computed(() => this.lines().reduce((sum, line) => sum + line.quantity, 0));

  readonly total = computed(
    () => this.lines().reduce((sum, line) => sum + Math.round(line.subtotal * 100), 0) / 100,
  );

  add(productId: number, quantity = 1): void {
    if (!this.products.getById(productId) || !Number.isInteger(quantity) || quantity < 1) {
      return;
    }
    this.setQuantity(productId, this.quantityOf(productId) + quantity);
  }

  increase(productId: number): void {
    this.add(productId, 1);
  }

  /** Decreasing a quantity of 1 removes the item. */
  decrease(productId: number): void {
    this.setQuantity(productId, this.quantityOf(productId) - 1);
  }

  /** Zero or less removes the item; values above MAX_QUANTITY are capped. */
  setQuantity(productId: number, quantity: number): void {
    if (!this.products.getById(productId) || !Number.isInteger(quantity)) {
      return;
    }
    if (quantity < 1) {
      this.remove(productId);
      return;
    }

    const next = { productId, quantity: Math.min(quantity, MAX_QUANTITY) };
    const exists = this.items().some((item) => item.productId === productId);
    this.save(
      exists
        ? this.items().map((item) => (item.productId === productId ? next : item))
        : [...this.items(), next],
    );
  }

  remove(productId: number): void {
    this.save(this.items().filter((item) => item.productId !== productId));
  }

  clear(): void {
    this.save([]);
  }

  private quantityOf(productId: number): number {
    return this.items().find((item) => item.productId === productId)?.quantity ?? 0;
  }

  private save(items: readonly CartItem[]): void {
    this.items.set(items);
    this.storage.write(STORAGE_KEY, items);
  }

  /** Keeps only well-formed entries for known products, merging duplicates. */
  private restore(): CartItem[] {
    const stored = this.storage.read(STORAGE_KEY);
    if (!Array.isArray(stored)) {
      return [];
    }

    const quantities = new Map<number, number>();
    for (const entry of stored as unknown[]) {
      const { productId, quantity } = (entry ?? {}) as Partial<CartItem>;
      if (
        typeof productId === 'number' &&
        typeof quantity === 'number' &&
        Number.isInteger(quantity) &&
        quantity > 0 &&
        this.products.getById(productId)
      ) {
        const combined = (quantities.get(productId) ?? 0) + quantity;
        quantities.set(productId, Math.min(combined, MAX_QUANTITY));
      }
    }
    return Array.from(quantities, ([productId, quantity]) => ({ productId, quantity }));
  }
}
