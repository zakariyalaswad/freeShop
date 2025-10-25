import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideStore, lucideShieldUser,lucideChevronsRight } from '@ng-icons/lucide';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  viewProviders:[provideIcons({lucideUser,lucideStore,lucideShieldUser,lucideChevronsRight})]
})
export class App {
  protected readonly title = signal('freeShop');
}
