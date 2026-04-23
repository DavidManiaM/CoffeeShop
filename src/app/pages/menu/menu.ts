import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, combineLatest, map, Subject, take, takeUntil } from 'rxjs';

import { Coffee, CoffeeCategory } from '../../models/coffee.model';
import { CartService } from '../../services/cart.service';
import { CoffeeService } from '../../services/coffee.service';
import { CoffeeCardComponent } from './coffee-card/coffee-card';

type CategoryFilter = CoffeeCategory | 'all';

interface CategoryOption {
  value: CategoryFilter;
  label: string;
}

@Component({
  selector: 'app-menu-page',
  imports: [AsyncPipe, FormsModule, CoffeeCardComponent],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuPageComponent implements OnInit, OnDestroy {
  private readonly coffeeService = inject(CoffeeService);
  private readonly cartService = inject(CartService);
  private readonly destroy$ = new Subject<void>();

  private readonly selectedCategory$ = new BehaviorSubject<CategoryFilter>('all');
  private readonly searchTerm$ = new BehaviorSubject<string>('');

  protected readonly activeCategory = signal<CategoryFilter>('all');
  protected readonly resultCount = signal(0);
  protected searchTerm = '';

  protected readonly categories: readonly CategoryOption[] = [
    { value: 'all', label: 'All' },
    { value: 'espresso', label: 'Espresso' },
    { value: 'pour-over', label: 'Pour Over' },
    { value: 'cold-brew', label: 'Cold Brew' },
    { value: 'signature', label: 'Signature' },
    { value: 'seasonal', label: 'Seasonal' },
  ];

  protected readonly filteredCoffees$ = combineLatest([
    this.coffeeService.getCoffees(),
    this.selectedCategory$,
    this.searchTerm$,
  ]).pipe(
    map(([coffees, category, searchTerm]) =>
      coffees.filter((coffee) => {
        const matchesCategory =
          category === 'all' ? true : coffee.category === category;
        const matchesSearch =
          searchTerm.length === 0
            ? true
            : coffee.name.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
      }),
    ),
  );

  ngOnInit(): void {
    this.filteredCoffees$
      .pipe(takeUntil(this.destroy$))
      .subscribe((coffees) => this.resultCount.set(coffees.length));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  protected setCategory(category: CategoryFilter): void {
    this.activeCategory.set(category);
    this.selectedCategory$.next(category);
  }

  protected onSearchTermChange(value: string): void {
    this.searchTerm$.next(value.trim().toLowerCase());
  }

  protected addCoffeeToCart(coffee: Coffee): void {
    this.cartService.addToCart(coffee).pipe(take(1)).subscribe();
  }
}
