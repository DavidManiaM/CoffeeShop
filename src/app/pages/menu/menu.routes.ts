import { Routes } from '@angular/router';

export const MENU_ROUTES: Routes = [
  {
    path: '',
    title: 'Coffee Menu',
    data: {
      description:
        'Explore espresso, pour over, cold brew, and signature coffee creations on our full menu.',
    },
    loadComponent: () => import('./menu').then((m) => m.MenuPageComponent),
  },
];
