import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';

import { Coffee, CoffeeCategory } from '../models/coffee.model';

const COFFEE_MENU: readonly Coffee[] = [
  {
    id: 1,
    name: 'Velvet Espresso',
    description: 'Dark chocolate notes with a velvety finish.',
    price: 4.5,
    category: 'espresso',
    imageUrl:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80',
    featured: true,
  },
  {
    id: 2,
    name: 'Honey Pour Over',
    description: 'Floral aroma with honey and citrus complexity.',
    price: 5.25,
    category: 'pour-over',
    imageUrl:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    featured: true,
  },
  {
    id: 3,
    name: 'Midnight Cold Brew',
    description: 'Slow-steeped cold brew with caramel sweetness.',
    price: 5,
    category: 'cold-brew',
    imageUrl:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
    featured: false,
  },
  {
    id: 4,
    name: 'Maple Oat Latte',
    description: 'A creamy signature latte with maple depth.',
    price: 6,
    category: 'signature',
    imageUrl:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    featured: true,
  },
  {
    id: 5,
    name: 'Spiced Orange Mocha',
    description: 'Mocha infused with orange peel and warm spice.',
    price: 6.5,
    category: 'seasonal',
    imageUrl:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    featured: false,
  },
  {
    id: 6,
    name: 'Classic Cortado',
    description: 'Balanced espresso and steamed milk, no fuss.',
    price: 4.75,
    category: 'espresso',
    imageUrl:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
    featured: false,
  },
  {
    id: 7,
    name: 'Citrus Bloom Filter',
    description: 'Bright acidity and jasmine aroma in every sip.',
    price: 5.5,
    category: 'pour-over',
    imageUrl:
      'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=900&q=80',
    featured: false,
  },
  {
    id: 8,
    name: 'Vanilla Ember Nitro',
    description: 'Nitro cold brew with subtle vanilla crema.',
    price: 6.25,
    category: 'cold-brew',
    imageUrl:
      'https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=900&q=80',
    featured: false,
  },
];

@Injectable({
  providedIn: 'root',
})
export class CoffeeService {
  private readonly coffeesSubject = new BehaviorSubject<readonly Coffee[]>(COFFEE_MENU);

  getCoffees(): Observable<readonly Coffee[]> {
    return this.coffeesSubject.asObservable();
  }

  getCoffeesByCategory(category: CoffeeCategory | 'all'): Observable<readonly Coffee[]> {
    return this.getCoffees().pipe(
      map((coffees) =>
        category === 'all'
          ? coffees
          : coffees.filter((coffee) => coffee.category === category),
      ),
    );
  }

  getFeaturedCoffees(): Observable<readonly Coffee[]> {
    return this.getCoffees().pipe(
      map((coffees) => coffees.filter((coffee) => coffee.featured)),
    );
  }
}
