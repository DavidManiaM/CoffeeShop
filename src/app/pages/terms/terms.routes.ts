import { Routes } from '@angular/router';

export const TERMS_ROUTES: Routes = [
  {
    path: '',
    title: 'Terms of Service',
    data: {
      description: 'Read Brewed Awakening terms for ordering, delivery, and use of services.',
    },
    loadComponent: () => import('./terms').then((m) => m.TermsPageComponent),
  },
];
