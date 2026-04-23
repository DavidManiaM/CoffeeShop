import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadChildren: () => import('./pages/home/home.routes').then((m) => m.HOME_ROUTES),
	},
	{
		path: 'menu',
		loadChildren: () => import('./pages/menu/menu.routes').then((m) => m.MENU_ROUTES),
	},
	{
		path: 'about',
		loadChildren: () => import('./pages/about/about.routes').then((m) => m.ABOUT_ROUTES),
	},
	{
		path: 'contact',
		loadChildren: () => import('./pages/contact/contact.routes').then((m) => m.CONTACT_ROUTES),
	},
	{
		path: 'privacy',
		loadChildren: () => import('./pages/privacy/privacy.routes').then((m) => m.PRIVACY_ROUTES),
	},
	{
		path: 'terms',
		loadChildren: () => import('./pages/terms/terms.routes').then((m) => m.TERMS_ROUTES),
	},
	{
		path: 'checkout',
		loadChildren: () =>
			import('./pages/checkout/checkout.routes').then((m) => m.CHECKOUT_ROUTES),
	},
	{
		path: 'cart',
		loadChildren: () => import('./pages/cart/cart.routes').then((m) => m.CART_ROUTES),
	},
	{
		path: 'not-found',
		loadChildren: () =>
			import('./pages/not-found/not-found.routes').then((m) => m.NOT_FOUND_ROUTES),
	},
	{
		path: '**',
		loadChildren: () =>
			import('./pages/not-found/not-found.routes').then((m) => m.NOT_FOUND_ROUTES),
	},
];
