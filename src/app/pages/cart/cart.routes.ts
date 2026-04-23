import { Routes } from '@angular/router';

export const CART_ROUTES: Routes = [
  {
    path: '',
    title: 'Your Cart',
    data: {
      description: 'Review selected drinks and adjust your order before checkout.',
      noIndex: true,
    },
    loadComponent: () => import('./cart').then((m) => m.CartPageComponent),
  },
];
