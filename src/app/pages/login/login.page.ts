import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class LoginPage {
  email: string = '';
  password: string = '';
  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async onLogin() {
    if (!this.email || !this.password) {
      this.showError('Por favor ingresa email y contraseña');
      return;
    }

    this.isLoading = true;

    try {
      const success = await this.authService.login(this.email, this.password);
      
      if (success) {
        this.router.navigate(['/products']);
      } else {
        this.showError('Error en el login. Intenta nuevamente.');
      }
    } catch (error) {
      this.showError('Error en el login');
    } finally {
      this.isLoading = false;
    }
  }

  private showError(message: string) {
    // En una app real usarías un toast de Ionic
    alert(message);
  }
}