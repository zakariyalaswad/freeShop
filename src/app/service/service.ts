import { Injectable, signal } from '@angular/core';
import { Product } from '../service-cats';

@Injectable({
  providedIn: 'root'
})
export class Service {
  public selectedProduct = signal<Product | null>(null);

  setmsg(product: Product) {
    this.selectedProduct.set(product);
  }

  getProduct() {
    return this.selectedProduct;
  }

  clearProduct() {
    this.selectedProduct.set(null);
  }
  public login=signal<boolean>(false);
}