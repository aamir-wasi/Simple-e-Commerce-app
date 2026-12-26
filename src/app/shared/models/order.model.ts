export interface OrderItem {
  readonly name: string;
  readonly quantity: number;
  readonly subtotal: number;
}

/** A simulated order. Contact and address details are deliberately not stored. */
export interface Order {
  readonly reference: string;
  readonly customerName: string;
  readonly items: readonly OrderItem[];
  readonly total: number;
  readonly createdAt: string;
}
