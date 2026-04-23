# Coffee Shop Angular Application - Task Tracker

## Global Setup
- [/] Update `index.html` — Google Fonts, meta tags
- [/] Create `styles.scss` — Full design system
- [ ] Update `app.config.ts` — Add router config with component input binding
- [ ] Update `app.routes.ts` — Lazy-loaded routes

## Models
- [ ] Create `coffee.model.ts` — Coffee & CartItem interfaces

## Services
- [ ] Create `coffee.service.ts` — BehaviorSubject + Observable coffee data
- [ ] Create `cart.service.ts` — BehaviorSubject cart state management

## Validators
- [ ] Create `custom-validators.ts` — Phone & profanity validators

## Shared Components
- [ ] Create `navbar/` component — Logo, nav links, cart badge
- [ ] Create `footer/` component — Shop info, social links

## Root Component
- [ ] Update `app.ts` — Import navbar, footer
- [ ] Update `app.html` — Layout with navbar + router-outlet + footer
- [ ] Update `app.scss` — Flexbox sticky footer

## Pages
- [ ] Create `home/` page — Hero + featured coffees
- [ ] Create `menu/` page — Category filter + coffee grid
- [ ] Create `coffee-card/` component — @Input/@Output child
- [ ] Create `about/` page — Story + values
- [ ] Create `contact/` page — Reactive form with validators
- [ ] Create `cart/` page — Cart items + quantity controls

## Verification
- [ ] Run `ng serve` and verify compilation
- [ ] Browser test all routes
