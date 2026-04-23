import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  input,
  output,
  signal,
} from '@angular/core';
import { CurrencyPipe } from '@angular/common';

import { Coffee } from '../../../models/coffee.model';

@Component({
  selector: 'app-coffee-card',
  imports: [CurrencyPipe],
  templateUrl: './coffee-card.html',
  styleUrl: './coffee-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoffeeCardComponent implements OnDestroy {
  readonly coffee = input.required<Coffee>();
  readonly addToCart = output<Coffee>();
  protected readonly addedRecently = signal(false);

  private addStateTimeout: ReturnType<typeof setTimeout> | null = null;

  protected onAddToCart(): void {
    this.addToCart.emit(this.coffee());
    this.addedRecently.set(true);

    if (this.addStateTimeout) {
      clearTimeout(this.addStateTimeout);
    }

    this.addStateTimeout = setTimeout(() => {
      this.addedRecently.set(false);
      this.addStateTimeout = null;
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.addStateTimeout) {
      clearTimeout(this.addStateTimeout);
      this.addStateTimeout = null;
    }
  }
}
