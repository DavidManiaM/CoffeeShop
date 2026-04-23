import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import {
  ActivatedRoute,
  NavigationEnd,
  PRIMARY_OUTLET,
  Router,
  type Data,
} from '@angular/router';
import { filter, map } from 'rxjs';

interface SeoRouteData extends Data {
  description?: string;
  image?: string;
  noIndex?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);

  private readonly siteName = 'Brewed Awakening';
  private readonly defaultDescription =
    'Discover handcrafted specialty coffee, seasonal brews, and fresh pastries at Brewed Awakening.';
  private readonly defaultImage =
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80';

  init(): void {
    this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd =>
            event instanceof NavigationEnd,
        ),
        map(() => this.getDeepestPrimaryRoute(this.activatedRoute)),
      )
      .subscribe((route) => this.applySeo(route));

    this.applySeo(this.getDeepestPrimaryRoute(this.activatedRoute));
  }

  private applySeo(route: ActivatedRoute): void {
    const routeData = route.snapshot.data as SeoRouteData;
    const routeTitle = route.snapshot.title;

    const pageTitle =
      typeof routeTitle === 'string' && routeTitle.length > 0
        ? `${routeTitle} | ${this.siteName}`
        : this.siteName;

    const description = routeData.description ?? this.defaultDescription;
    const image = routeData.image ?? this.defaultImage;
    const noIndex = routeData.noIndex === true;
    const canonicalUrl = this.buildCanonicalUrl();

    this.title.setTitle(pageTitle);

    this.updateMetaByName('description', description);
    this.updateMetaByName('robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    this.updateMetaByProperty('og:title', pageTitle);
    this.updateMetaByProperty('og:description', description);
    this.updateMetaByProperty('og:type', 'website');
    this.updateMetaByProperty('og:url', canonicalUrl);
    this.updateMetaByProperty('og:image', image);
    this.updateMetaByName('twitter:card', 'summary_large_image');
    this.updateMetaByName('twitter:title', pageTitle);
    this.updateMetaByName('twitter:description', description);
    this.updateMetaByName('twitter:image', image);

    this.setCanonicalTag(canonicalUrl);
  }

  private getDeepestPrimaryRoute(route: ActivatedRoute): ActivatedRoute {
    let currentRoute = route;

    while (
      currentRoute.firstChild &&
      currentRoute.firstChild.outlet === PRIMARY_OUTLET
    ) {
      currentRoute = currentRoute.firstChild;
    }

    return currentRoute;
  }

  private buildCanonicalUrl(): string {
    const baseOrigin = this.document.location?.origin ?? 'https://brewed-awakening.example.com';
    const path = this.router.url.split('?')[0] ?? '/';

    return new URL(path, baseOrigin).toString();
  }

  private setCanonicalTag(url: string): void {
    const existing = this.document.head.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;

    if (existing) {
      existing.href = url;
      return;
    }

    const canonical = this.document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    this.document.head.appendChild(canonical);
  }

  private updateMetaByName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private updateMetaByProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }
}
