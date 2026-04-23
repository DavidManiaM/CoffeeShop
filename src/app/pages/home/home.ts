import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable, take } from 'rxjs';

import { Coffee } from '../../models/coffee.model';
import { CartService } from '../../services/cart.service';
import { CoffeeService } from '../../services/coffee.service';
import { CoffeeCardComponent } from '../menu/coffee-card/coffee-card';

@Component({
  selector: 'app-home-page',
  imports: [AsyncPipe, RouterLink, CoffeeCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements OnInit, AfterViewInit {
  private readonly coffeeService = inject(CoffeeService);
  private readonly cartService = inject(CartService);

  protected featuredCoffees$!: Observable<readonly Coffee[]>;
  protected readonly showFeatured = signal(false);

  ngOnInit(): void {
    this.featuredCoffees$ = this.coffeeService.getFeaturedCoffees();
  }

  ngAfterViewInit(): void {
    queueMicrotask(() => this.showFeatured.set(true));
  }

  protected addToCart(coffee: Coffee): void {
    this.cartService.addToCart(coffee).pipe(take(1)).subscribe();
  }
}
