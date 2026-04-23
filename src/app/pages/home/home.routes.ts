import { Routes } from '@angular/router';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    title: 'Premium Coffee Shop',
    data: {
      description:
        'Brewed Awakening offers handcrafted coffee, featured blends, and a premium coffee house experience.',
    },
    loadComponent: () => import('./home').then((m) => m.HomePageComponent),
  },
];
