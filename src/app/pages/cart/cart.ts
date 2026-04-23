import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Subject, take, takeUntil } from 'rxjs';

import { CartItem } from '../../models/coffee.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-page',
  imports: [AsyncPipe, CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartPageComponent implements OnInit, OnDestroy {
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);
  private readonly destroy$ = new Subject<void>();
  private undoTimeout: ReturnType<typeof setTimeout> | null = null;
  private lastRemovedItem: CartItem | null = null;
  private readonly freeShippingThreshold = 30;

  protected readonly cartItems$ = this.cartService.getCartItems();
  protected readonly cartTotal$ = this.cartService.getCartTotal();
  protected readonly cartCount = signal(0);
  protected readonly shippingRemaining = signal(this.freeShippingThreshold);
  protected readonly shippingProgress = signal(0);
  protected readonly showUndoNotice = signal(false);
  protected readonly removedItemName = signal('');

  ngOnInit(): void {
    this.cartService
      .getCartCount()
      .pipe(takeUntil(this.destroy$))
      .subscribe((count) => this.cartCount.set(count));

    this.cartService
      .getCartTotal()
      .pipe(takeUntil(this.destroy$))
      .subscribe((total) => {
        const remaining = Math.max(0, this.freeShippingThreshold - total);
        this.shippingRemaining.set(remaining);
        this.shippingProgress.set(
          Math.min(100, Math.round((total / this.freeShippingThreshold) * 100)),
        );
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();

    if (this.undoTimeout) {
      clearTimeout(this.undoTimeout);
      this.undoTimeout = null;
    }
  }

  protected increaseQuantity(item: CartItem): void {
    this.cartService
      .updateQuantity(item.coffee.id, item.quantity + 1)
      .pipe(take(1))
      .subscribe();
  }

  protected decreaseQuantity(item: CartItem): void {
    if (item.quantity === 1) {
      this.removeItem(item);
      return;
    }

    this.cartService
      .updateQuantity(item.coffee.id, item.quantity - 1)
      .pipe(take(1))
      .subscribe();
  }

  protected removeItem(item: CartItem): void {
    this.lastRemovedItem = {
      coffee: { ...item.coffee },
      quantity: item.quantity,
    };

    this.cartService.removeFromCart(item.coffee.id).pipe(take(1)).subscribe(() => {
      this.showUndoNotice.set(true);
      this.removedItemName.set(item.coffee.name);

      if (this.undoTimeout) {
        clearTimeout(this.undoTimeout);
      }

      this.undoTimeout = setTimeout(() => {
        this.resetUndoNotice();
      }, 4500);
    });
  }

  protected undoRemove(): void {
    if (!this.lastRemovedItem) {
      this.resetUndoNotice();
      return;
    }

    this.cartService.restoreCartItem(this.lastRemovedItem).pipe(take(1)).subscribe();
    this.resetUndoNotice();
  }

  protected clearCart(): void {
    if (!confirm('Clear all items from your cart?')) {
      return;
    }

    this.cartService.clearCart().pipe(take(1)).subscribe();
    this.resetUndoNotice();
  }

  protected navigateToMenu(): void {
    void this.router.navigate(['/menu']);
  }

  protected navigateToCheckout(): void {
    void this.router.navigate(['/checkout']);
  }

  private resetUndoNotice(): void {
    this.showUndoNotice.set(false);
    this.removedItemName.set('');
    this.lastRemovedItem = null;

    if (this.undoTimeout) {
      clearTimeout(this.undoTimeout);
      this.undoTimeout = null;
    }
  }
}
