import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class CartPage implements OnInit {
  cartItems: any[] = [];
  total: number = 0;
  isEmpty: boolean = true;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getCartTotal();
      this.isEmpty = this.cartItems.length === 0;
    });
  }

  increaseQuantity(item: any) {
    this.cartService.updateQuantity(item.id, item.quantity + 1);
  }

  decreaseQuantity(item: any) {
    this.cartService.updateQuantity(item.id, item.quantity - 1);
  }

  removeItem(item: any) {
    this.cartService.removeFromCart(item.id);
  }

  clearCart() {
    this.cartService.clearCart();
  }

  continueShopping() {
    this.router.navigate(['/products']);
  }

  checkout() {
    // Simulación de proceso de pago
    alert('¡Compra realizada con éxito! Total: ' + this.total.toLocaleString('es-CO', { style: 'currency', currency: 'COP' }));
    this.clearCart();
  }

  getItemTotal(item: any): number {
    return item.price * item.quantity;
  }
}