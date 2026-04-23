import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { Subject, takeUntil } from 'rxjs';

import { Coffee } from '../../models/coffee.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-toast',
  imports: [],
  templateUrl: './cart-toast.html',
  styleUrl: './cart-toast.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartToastComponent implements OnInit, OnDestroy {
  private readonly cartService = inject(CartService);
  private readonly destroy$ = new Subject<void>();
  private hideTimeout: ReturnType<typeof setTimeout> | null = null;

  protected readonly isVisible = signal(false);
  protected readonly coffeeName = signal('');

  ngOnInit(): void {
    this.cartService
      .getLastAddedCoffee()
      .pipe(takeUntil(this.destroy$))
      .subscribe((coffee) => this.showToast(coffee));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();

    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }
  }

  protected dismiss(): void {
    this.isVisible.set(false);

    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
  }

  private showToast(coffee: Coffee): void {
    this.coffeeName.set(coffee.name);
    this.isVisible.set(true);

    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }

    this.hideTimeout = setTimeout(() => {
      this.isVisible.set(false);
      this.hideTimeout = null;
    }, 1700);
  }
}
