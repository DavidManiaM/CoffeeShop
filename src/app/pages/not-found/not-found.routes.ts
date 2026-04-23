import { Routes } from '@angular/router';

export const NOT_FOUND_ROUTES: Routes = [
  {
    path: '',
    title: 'Page Not Found',
    data: {
      description: 'The requested Brewed Awakening page could not be found.',
      noIndex: true,
    },
    loadComponent: () => import('./not-found').then((m) => m.NotFoundPageComponent),
  },
];
