import { Routes } from '@angular/router';

export const ABOUT_ROUTES: Routes = [
  {
    path: '',
    title: 'About Our Roastery',
    data: {
      description:
        'Learn the Brewed Awakening story, values, and sourcing standards behind every cup.',
    },
    loadComponent: () => import('./about').then((m) => m.AboutPageComponent),
  },
];
