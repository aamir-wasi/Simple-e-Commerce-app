import { Product } from './product.model';

/** What is kept in the cart and persisted: only the product reference and quantity. */
export interface CartItem {
  readonly productId: number;
  readonly quantity: number;
}

/** A cart item joined with its product, ready for display. */
export interface CartLine {
  readonly product: Product;
  readonly quantity: number;
  readonly subtotal: number;
}
