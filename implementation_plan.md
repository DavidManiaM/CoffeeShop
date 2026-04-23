# Coffee Shop Angular Web Application

Build a professional, visually stunning coffee shop website demonstrating all required Angular features on the existing Angular 21 project.

## Architecture Overview

```
src/app/
├── app.ts / app.html / app.scss          # Root component with navbar + router-outlet
├── app.routes.ts                         # Top-level routes with lazy loading
├── app.config.ts                         # Providers (router, forms, hydration)
│
├── components/                           # Shared/reusable components
│   ├── navbar/                           # Navigation bar (RouterLink)
│   └── footer/                           # Site footer
│
├── models/
│   └── coffee.model.ts                   # Coffee & CartItem interfaces
│
├── services/
│   ├── coffee.service.ts                 # Coffee menu data (Observable, BehaviorSubject)
│   └── cart.service.ts                   # Cart state management (BehaviorSubject, Observable)
│
├── validators/
│   └── custom-validators.ts             # Custom form validators
│
├── pages/
│   ├── home/                             # Hero section + featured coffees
│   │   ├── home.ts / home.html / home.scss
│   │   └── home.routes.ts               # Lazy-loaded route
│   │
│   ├── menu/                             # Full menu with filtering
│   │   ├── menu.ts / menu.html / menu.scss
│   │   ├── menu.routes.ts
│   │   └── coffee-card/                  # Child component (@Input/@Output)
│   │       ├── coffee-card.ts / coffee-card.html / coffee-card.scss
│   │
│   ├── about/                            # About the coffee shop
│   │   ├── about.ts / about.html / about.scss
│   │   └── about.routes.ts
│   │
│   ├── contact/                          # Contact form with validators
│   │   ├── contact.ts / contact.html / contact.scss
│   │   └── contact.routes.ts
│   │
│   └── cart/                             # Shopping cart
│       ├── cart.ts / cart.html / cart.scss
│       └── cart.routes.ts
```

## Angular Features Demonstrated

| Feature | Where Used |
|---|---|
| **Router Outlet** | `app.html` — `<router-outlet>` renders pages |
| **Components** | Navbar, Footer, Home, Menu, CoffeeCard, About, Contact, Cart |
| **Lazy Loading** | Every page route uses `loadComponent` / `loadChildren` |
| **Data Binding** | Property `[binding]`, event `(binding)`, two-way `[(ngModel)]`, interpolation `{{ }}` |
| **@if / @else** | Cart empty state, form validation messages, conditional UI |
| **@for** | Menu items list, cart items list, featured coffees |
| **Lifecycle Hooks** | `OnInit`, `OnDestroy`, `AfterViewInit` |
| **@Input / @Output** | CoffeeCard receives coffee data via `@Input`, emits add-to-cart via `@Output` |
| **Observables** | CoffeeService & CartService use `BehaviorSubject` + `Observable` |
| **Services** | `CoffeeService` (menu data), `CartService` (cart state) |
| **Validators** | Built-in (`required`, `email`, `minLength`) + custom phone validator & custom "no profanity" validator |

## Proposed Changes

### Global Setup

#### [MODIFY] [index.html](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/index.html)
- Add Google Fonts (Inter) and meta description for SEO

#### [MODIFY] [styles.scss](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/styles.scss)
- Full design system: CSS variables for coffee-themed palette (warm browns, cream, dark espresso), typography, animations, utility classes

#### [MODIFY] [app.config.ts](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/app/app.config.ts)
- Add `provideRouter` with `withComponentInputBinding()`

---

### Root Component

#### [MODIFY] [app.ts](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/app/app.ts)
- Import Navbar, Footer components; keep `<router-outlet>`

#### [MODIFY] [app.html](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/app/app.html)
- Add `<app-navbar>`, `<router-outlet>`, `<app-footer>` layout

#### [MODIFY] [app.scss](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/app/app.scss)
- Flexbox layout for sticky footer

---

### Models

#### [NEW] [coffee.model.ts](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/app/models/coffee.model.ts)
- `Coffee` interface (id, name, description, price, category, imageUrl, featured)
- `CartItem` interface (coffee, quantity)

---

### Services

#### [NEW] [coffee.service.ts](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/app/services/coffee.service.ts)
- Injectable service with BehaviorSubject holding coffee array
- Methods: `getCoffees()`, `getCoffeesByCategory()`, `getFeaturedCoffees()`
- Returns `Observable<Coffee[]>`

#### [NEW] [cart.service.ts](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/app/services/cart.service.ts)
- Injectable service with BehaviorSubject for cart items
- Methods: `addToCart()`, `removeFromCart()`, `updateQuantity()`, `getCartItems()`, `getCartTotal()`, `getCartCount()`
- All return Observables

---

### Validators

#### [NEW] [custom-validators.ts](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/app/validators/custom-validators.ts)
- `phoneValidator`: validates phone number format via regex
- `noProfanityValidator`: rejects messages containing blocked words

---

### Shared Components

#### [NEW] navbar/ component
- Logo, nav links using `routerLink`, cart icon with live item count (Observable subscription)
- Mobile-responsive hamburger menu
- Uses `OnInit`, `OnDestroy` lifecycle hooks + `CartService`

#### [NEW] footer/ component
- Coffee shop info, social links, copyright

---

### Pages (all lazy-loaded)

#### [NEW] home/ page
- Hero section with CTA button
- Featured coffees grid using `@for` and `CoffeeCard` component
- Uses `CoffeeService.getFeaturedCoffees()` — Observable + `async` pipe
- `OnInit` lifecycle hook

#### [NEW] menu/ page
- Category filter buttons, full coffee grid
- Uses `@for` to iterate coffees, `@if` for empty state
- `CoffeeCard` child component with `@Input` (coffee data) and `@Output` (addToCart event)
- Subscribe to `CoffeeService` Observable

#### [NEW] coffee-card/ component (child of menu)
- `@Input() coffee: Coffee` — receives data from parent
- `@Output() addToCart = new EventEmitter<Coffee>()` — emits to parent
- Property binding for image, interpolation for name/price
- Hover animations

#### [NEW] about/ page
- Story section, values cards using `@for`
- Simple static content with nice design

#### [NEW] contact/ page  
- **Reactive form** with `FormBuilder`
- Fields: name, email, phone, message
- Built-in validators: `Validators.required`, `Validators.email`, `Validators.minLength`
- Custom validators: `phoneValidator`, `noProfanityValidator`
- Validation error messages shown with `@if`
- Success message with `@if / @else`
- `OnInit` + `OnDestroy` lifecycle hooks

#### [NEW] cart/ page
- Displays cart items with `@for`
- Empty cart state with `@if / @else`
- Quantity controls with event binding
- Total calculation from CartService Observable
- `OnInit` + `OnDestroy` lifecycle hooks

---

### Routes

#### [MODIFY] [app.routes.ts](file:///c:/Users/David/Desktop/ProjectsAn2Sem2/Angular/CopilotProject/src/app/app.routes.ts)
- All routes use `loadComponent` for lazy loading:
  - `''` → Home
  - `'menu'` → Menu
  - `'about'` → About
  - `'contact'` → Contact
  - `'cart'` → Cart
  - `'**'` → redirect to Home

## Design Theme

- **Color Palette**: Espresso brown (#3C2415), warm cream (#F5E6D3), caramel (#D4A574), dark roast (#1A0E0A), accent gold (#C8956C)
- **Typography**: Inter font family
- **Style**: Warm, premium coffee shop aesthetic with subtle grain textures, smooth transitions, glassmorphism on cards
- **Micro-animations**: Hover effects on cards, fade-in on scroll, smooth route transitions

## Verification Plan

### Automated
- Run `ng serve` and verify the app compiles without errors
- Navigate through all routes via browser tool

### Manual Verification
- Visual inspection of all pages via browser screenshots
- Test form validation (submit empty form, invalid email, invalid phone)
- Test cart operations (add, remove, update quantity)
