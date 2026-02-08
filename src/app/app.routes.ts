import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./pages/landing/landing.page').then((m) => m.LandingPage)
	},
	{
		path: 'fiyatlandirma',
		loadComponent: () => import('./pages/pricing/pricing.page').then((m) => m.PricingPage)
	},
	{
		path: 'iletisim',
		loadComponent: () => import('./pages/contact/contact.page').then((m) => m.ContactPage)
	},
	{
		path: 'hakkimizda',
		loadComponent: () => import('./pages/about/about.page').then((m) => m.AboutPage)
	},
	{
		path: 'cozumler',
		loadComponent: () => import('./pages/solutions/solutions.page').then((m) => m.SolutionsPage)
	},
	{
		path: 'gizlilik',
		loadComponent: () => import('./pages/privacy/privacy.page').then((m) => m.PrivacyPage)
	},
	{
		path: 'haberler',
		loadComponent: () => import('./pages/blog/blog.page').then((m) => m.BlogPage)
	},
	{
		path: 'referanslar',
		loadComponent: () => import('./pages/partners/partners.page').then((m) => m.PartnersPage)
	},
	{
		path: 'haberler/:id',
		loadComponent: () => import('./pages/blog-detail/blog-detail.page').then((m) => m.BlogDetailPage)
	},
	{
		path: 'sss',
		loadComponent: () => import('./pages/faq/faq.page').then((m) => m.FaqPage)
	},
	{
		path: '**',
		redirectTo: ''
	}
];
