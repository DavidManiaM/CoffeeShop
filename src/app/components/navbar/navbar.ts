import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent implements OnInit, OnDestroy {
  private readonly cartService = inject(CartService);
  private readonly destroy$ = new Subject<void>();
  private pulseTimeout: ReturnType<typeof setTimeout> | null = null;

  protected readonly isMenuOpen = signal(false);
  protected readonly cartCount = signal(0);
  protected readonly cartPulse = signal(false);

  ngOnInit(): void {
    this.cartService
      .getCartCount()
      .pipe(takeUntil(this.destroy$))
      .subscribe((count) => this.cartCount.set(count));

    this.cartService
      .getLastAddedCoffee()
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.triggerCartPulse());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();

    if (this.pulseTimeout) {
      clearTimeout(this.pulseTimeout);
      this.pulseTimeout = null;
    }
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  private triggerCartPulse(): void {
    this.cartPulse.set(true);

    if (this.pulseTimeout) {
      clearTimeout(this.pulseTimeout);
    }

    this.pulseTimeout = setTimeout(() => {
      this.cartPulse.set(false);
      this.pulseTimeout = null;
    }, 700);
  }
}
