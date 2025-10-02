import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../services/cart';
import { mockProducts } from '../../services/products.data';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ProductDetailPage implements OnInit {
  product: any = null;
  quantity: number = 1;
  isLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.loadProduct();
  }

  loadProduct() {
    const productId = this.route.snapshot.paramMap.get('id');
    this.product = mockProducts.find(p => p.id === productId);
    this.isLoading = false;
    
    if (!this.product) {
      // Si no encuentra el producto, redirige a la lista
      this.router.navigate(['/products']);
    }
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  increaseQuantity() {
    if (this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  addToCart() {
    this.cartService.addToCart(this.product, this.quantity);
    this.router.navigate(['/cart']);
  }

  buyNow() {
    this.cartService.addToCart(this.product, this.quantity);
    this.router.navigate(['/cart']);
  }
}