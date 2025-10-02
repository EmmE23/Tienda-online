import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from './storage';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<any[]>([]);
  public cartItems$ = this.cartItemsSubject.asObservable();

  constructor(private storageService: StorageService) {
    this.loadCart();
  }

  private async loadCart() {
    const cart = await this.storageService.get('cart');
    if (cart) {
      this.cartItemsSubject.next(cart);
    }
  }

  async addToCart(product: any, quantity: number = 1) {
    const currentCart = this.cartItemsSubject.value;
    const existingItem = currentCart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentCart.push({
        ...product,
        quantity: quantity
      });
    }

    await this.saveCart(currentCart);
  }

  async removeFromCart(productId: string) {
    const currentCart = this.cartItemsSubject.value.filter(item => item.id !== productId);
    await this.saveCart(currentCart);
  }

  async updateQuantity(productId: string, quantity: number) {
    const currentCart = this.cartItemsSubject.value;
    const item = currentCart.find(item => item.id === productId);
    
    if (item) {
      if (quantity <= 0) {
        return this.removeFromCart(productId);
      }
      item.quantity = quantity;
      await this.saveCart(currentCart);
    }
  }

  async clearCart() {
    await this.saveCart([]);
  }

  private async saveCart(cart: any[]) {
    this.cartItemsSubject.next(cart);
    await this.storageService.set('cart', cart);
  }

  getCartItems() {
    return this.cartItems$;
  }

  getCartItemCount() {
    return this.cartItemsSubject.value.reduce((total, item) => total + item.quantity, 0);
  }

  getCartTotal() {
    return this.cartItemsSubject.value.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}