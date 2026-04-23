import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, map, Observable, Subject } from 'rxjs';

import { CartItem, Coffee } from '../models/coffee.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly storageKey = 'brewed-awakening-cart-v1';
  private readonly cartItemsSubject = new BehaviorSubject<readonly CartItem[]>(
    this.getStoredCartItems(),
  );
  private readonly addedCoffeeSubject = new Subject<Coffee>();

  addToCart(coffee: Coffee): Observable<readonly CartItem[]> {
    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find((item) => item.coffee.id === coffee.id);
    let nextItems: readonly CartItem[];

    if (existingItem) {
      nextItems = currentItems.map((item) =>
          item.coffee.id === coffee.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
    } else {
      nextItems = [...currentItems, { coffee, quantity: 1 }];
    }

    this.setCartItems(nextItems);

    this.addedCoffeeSubject.next(coffee);

    return this.getCartItems();
  }

  removeFromCart(coffeeId: number): Observable<readonly CartItem[]> {
    this.setCartItems(
      this.cartItemsSubject.value.filter((item) => item.coffee.id !== coffeeId),
    );
    return this.getCartItems();
  }

  updateQuantity(coffeeId: number, quantity: number): Observable<readonly CartItem[]> {
    const normalizedQuantity = Math.max(1, quantity);
    this.setCartItems(
      this.cartItemsSubject.value.map((item) =>
        item.coffee.id === coffeeId
          ? { ...item, quantity: normalizedQuantity }
          : item,
      ),
    );
    return this.getCartItems();
  }

  clearCart(): Observable<readonly CartItem[]> {
    this.setCartItems([]);
    return this.getCartItems();
  }

  restoreCartItem(restoredItem: CartItem): Observable<readonly CartItem[]> {
    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find(
      (item) => item.coffee.id === restoredItem.coffee.id,
    );

    const nextItems = existingItem
      ? currentItems.map((item) =>
          item.coffee.id === restoredItem.coffee.id
            ? { ...item, quantity: item.quantity + restoredItem.quantity }
            : item,
        )
      : [...currentItems, restoredItem];

    this.setCartItems(nextItems);
    return this.getCartItems();
  }

  getCartItems(): Observable<readonly CartItem[]> {
    return this.cartItemsSubject.asObservable();
  }

  getLastAddedCoffee(): Observable<Coffee> {
    return this.addedCoffeeSubject.asObservable();
  }

  getCartTotal(): Observable<number> {
    return this.getCartItems().pipe(
      map((items) =>
        items.reduce(
          (total, item) => total + item.coffee.price * item.quantity,
          0,
        ),
      ),
    );
  }

  getCartCount(): Observable<number> {
    return this.getCartItems().pipe(
      map((items) =>
        items.reduce((count, item) => count + item.quantity, 0),
      ),
    );
  }

  private setCartItems(items: readonly CartItem[]): void {
    this.cartItemsSubject.next(items);
    this.persistCartItems(items);
  }

  private persistCartItems(items: readonly CartItem[]): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  private getStoredCartItems(): readonly CartItem[] {
    if (!this.isBrowser) {
      return [];
    }

    const rawCart = localStorage.getItem(this.storageKey);
    if (!rawCart) {
      return [];
    }

    try {
      const parsedCart = JSON.parse(rawCart);
      if (!Array.isArray(parsedCart)) {
        return [];
      }

      return parsedCart
        .filter((item) => this.isValidCartItem(item))
        .map((item) => ({
          coffee: item.coffee,
          quantity: Math.max(1, Math.floor(item.quantity)),
        }));
    } catch {
      return [];
    }
  }

  private isValidCartItem(value: unknown): value is CartItem {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const candidate = value as Partial<CartItem>;
    return (
      this.isValidCoffee(candidate.coffee) &&
      typeof candidate.quantity === 'number' &&
      Number.isFinite(candidate.quantity) &&
      candidate.quantity > 0
    );
  }

  private isValidCoffee(value: unknown): value is Coffee {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const candidate = value as Partial<Coffee>;
    return (
      typeof candidate.id === 'number' &&
      typeof candidate.name === 'string' &&
      typeof candidate.description === 'string' &&
      typeof candidate.price === 'number' &&
      typeof candidate.category === 'string' &&
      typeof candidate.imageUrl === 'string' &&
      typeof candidate.featured === 'boolean'
    );
  }
}
