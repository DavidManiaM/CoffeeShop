import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { AsyncPipe, CurrencyPipe, isPlatformBrowser } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { debounceTime, Subject, take, takeUntil } from 'rxjs';

import { CartService } from '../../services/cart.service';
import { phoneValidator } from '../../validators/custom-validators';

type PaymentMethod = 'card' | 'cash' | 'transfer';

type CheckoutField =
  | 'fullName'
  | 'email'
  | 'phone'
  | 'address'
  | 'city'
  | 'postalCode'
  | 'notes';

@Component({
  selector: 'app-checkout-page',
  imports: [AsyncPipe, CurrencyPipe, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutPageComponent implements OnInit, OnDestroy {
  private readonly cartService = inject(CartService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly destroy$ = new Subject<void>();
  private readonly draftStorageKey = 'brewed-awakening-checkout-draft-v1';
  private draftSavedTimeout: ReturnType<typeof setTimeout> | null = null;

  protected readonly cartItems$ = this.cartService.getCartItems();
  protected readonly cartTotal$ = this.cartService.getCartTotal();
  protected readonly cartCount = signal(0);
  protected readonly orderPlaced = signal(false);
  protected readonly placedTotal = signal(0);
  protected readonly orderReference = signal('');
  protected readonly draftSaved = signal(false);

  protected readonly checkoutForm = this.formBuilder.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, phoneValidator]],
    address: ['', [Validators.required, Validators.minLength(8)]],
    city: ['', [Validators.required]],
    postalCode: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9 -]{4,10}$/)]],
    paymentMethod: this.formBuilder.nonNullable.control<PaymentMethod>('card', [
      Validators.required,
    ]),
    notes: ['', [Validators.maxLength(180)]],
  });

  ngOnInit(): void {
    this.cartService
      .getCartCount()
      .pipe(takeUntil(this.destroy$))
      .subscribe((count) => this.cartCount.set(count));

    this.restoreCheckoutDraft();

    this.checkoutForm.valueChanges
      .pipe(debounceTime(250), takeUntil(this.destroy$))
      .subscribe(() => this.persistCheckoutDraft());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();

    if (this.draftSavedTimeout) {
      clearTimeout(this.draftSavedTimeout);
      this.draftSavedTimeout = null;
    }
  }

  protected hasError(field: CheckoutField, errorCode: string): boolean {
    const control = this.checkoutForm.controls[field];
    return control.touched && control.hasError(errorCode);
  }

  protected submitOrder(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.cartTotal$.pipe(take(1)).subscribe((total) => this.placedTotal.set(total));

    this.orderReference.set(`BA-${Date.now().toString().slice(-6)}`);
    this.orderPlaced.set(true);

    this.cartService.clearCart().pipe(take(1)).subscribe();
    this.clearCheckoutDraft();

    this.checkoutForm.reset({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postalCode: '',
      paymentMethod: 'card',
      notes: '',
    }, { emitEvent: false });
  }

  protected notesLength(): number {
    return this.checkoutForm.controls.notes.value.length;
  }

  protected navigateToMenu(): void {
    void this.router.navigate(['/menu']);
  }

  protected navigateToCart(): void {
    void this.router.navigate(['/cart']);
  }

  private persistCheckoutDraft(): void {
    if (!this.isBrowser) {
      return;
    }

    const draftPayload = this.checkoutForm.getRawValue();
    localStorage.setItem(this.draftStorageKey, JSON.stringify(draftPayload));

    this.draftSaved.set(true);

    if (this.draftSavedTimeout) {
      clearTimeout(this.draftSavedTimeout);
    }

    this.draftSavedTimeout = setTimeout(() => {
      this.draftSaved.set(false);
      this.draftSavedTimeout = null;
    }, 1200);
  }

  private restoreCheckoutDraft(): void {
    if (!this.isBrowser) {
      return;
    }

    const rawDraft = localStorage.getItem(this.draftStorageKey);
    if (!rawDraft) {
      return;
    }

    try {
      const parsedDraft = JSON.parse(rawDraft) as Record<string, unknown>;
      this.checkoutForm.patchValue(
        {
          fullName: this.normalizeText(parsedDraft['fullName']),
          email: this.normalizeText(parsedDraft['email']),
          phone: this.normalizeText(parsedDraft['phone']),
          address: this.normalizeText(parsedDraft['address']),
          city: this.normalizeText(parsedDraft['city']),
          postalCode: this.normalizeText(parsedDraft['postalCode']),
          paymentMethod: this.normalizePaymentMethod(parsedDraft['paymentMethod']),
          notes: this.normalizeText(parsedDraft['notes']),
        },
        { emitEvent: false },
      );
    } catch {
      this.clearCheckoutDraft();
    }
  }

  private clearCheckoutDraft(): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.removeItem(this.draftStorageKey);
    this.draftSaved.set(false);
  }

  private normalizeText(value: unknown): string {
    return typeof value === 'string' ? value : '';
  }

  private normalizePaymentMethod(value: unknown): PaymentMethod {
    return value === 'cash' || value === 'transfer' || value === 'card'
      ? value
      : 'card';
  }
}
