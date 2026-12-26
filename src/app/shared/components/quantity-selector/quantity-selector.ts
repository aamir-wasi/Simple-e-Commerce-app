import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-quantity-selector',
  templateUrl: './quantity-selector.html',
  styleUrl: './quantity-selector.scss',
})
export class QuantitySelector {
  readonly value = input.required<number>();
  readonly label = input.required<string>();
  readonly min = input(1);
  readonly max = input(99);
  readonly valueChange = output<number>();

  protected step(delta: number): void {
    this.emit(this.value() + delta);
  }

  /** Invalid typed values are reverted; values above the maximum are capped. */
  protected commit(field: HTMLInputElement): void {
    const typed = field.valueAsNumber;
    const valid = Number.isInteger(typed) && typed >= this.min();
    const next = valid ? Math.min(typed, this.max()) : this.value();
    field.value = String(next);
    this.emit(next);
  }

  private emit(next: number): void {
    if (next !== this.value() && next >= this.min() && next <= this.max()) {
      this.valueChange.emit(next);
    }
  }
}
