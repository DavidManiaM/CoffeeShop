import { Routes } from '@angular/router';

export const CONTACT_ROUTES: Routes = [
  {
    path: '',
    title: 'Contact and Reservations',
    data: {
      description:
        'Contact Brewed Awakening for reservations, events, partnerships, and support.',
    },
    loadComponent: () => import('./contact').then((m) => m.ContactPageComponent),
  },
];
