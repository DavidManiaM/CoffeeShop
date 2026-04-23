import { Routes } from '@angular/router';

export const CHECKOUT_ROUTES: Routes = [
  {
    path: '',
    title: 'Checkout',
    data: {
      description: 'Secure checkout for your Brewed Awakening order.',
      noIndex: true,
    },
    loadComponent: () => import('./checkout').then((m) => m.CheckoutPageComponent),
  },
];
