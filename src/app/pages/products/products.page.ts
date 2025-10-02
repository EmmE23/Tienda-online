import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../services/cart';
import { AuthService } from '../../services/auth';
import { mockProducts } from '../../services/products.data';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule, CurrencyPipe]
})
export class ProductsPage implements OnInit {
  products = mockProducts;
  filteredProducts = mockProducts;
  searchTerm: string = '';
  selectedCategory: string = 'all';
  isLoading: boolean = false;
  cartItemCount: number = 0;

  categories = [
    'all',
    'Tecnología',
    'Audio',
    'Wearables',
    'Fotografía'
  ];

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCartCount();
  }

  loadCartCount() {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItemCount = items.reduce((total, item) => total + item.quantity, 0);
    });
  }

  searchProducts() {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.selectedCategory === 'all' || product.category === this.selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }

  onCategoryChange(event: any) {
    this.selectedCategory = event.detail.value;
    this.searchProducts();
  }

  goToProductDetail(product: any) {
    this.router.navigate(['/product-detail', product.id]);
  }

  addToCart(product: any, event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(product, 1);
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  doRefresh(event: any) {
    setTimeout(() => {
      this.isLoading = false;
      event.target.complete();
    }, 1000);
  }
}