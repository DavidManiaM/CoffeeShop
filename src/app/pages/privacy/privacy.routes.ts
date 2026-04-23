import { Routes } from '@angular/router';

export const PRIVACY_ROUTES: Routes = [
  {
    path: '',
    title: 'Privacy Policy',
    data: {
      description: 'Learn how Brewed Awakening handles and protects your personal information.',
    },
    loadComponent: () => import('./privacy').then((m) => m.PrivacyPageComponent),
  },
];
