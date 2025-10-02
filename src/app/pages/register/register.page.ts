import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class RegisterPage {
  name: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  isLoading: boolean = false;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async onRegister() {
    if (!this.name || !this.email || !this.password) {
      this.showError('Por favor completa todos los campos');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.showError('Las contraseñas no coinciden');
      return;
    }

    if (this.password.length < 6) {
      this.showError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    this.isLoading = true;

    try {
      const success = await this.authService.register({
        name: this.name,
        email: this.email,
        password: this.password
      });
      
      if (success) {
        this.router.navigate(['/products']);
      } else {
        this.showError('Error en el registro. Intenta nuevamente.');
      }
    } catch (error) {
      this.showError('Error en el registro');
    } finally {
      this.isLoading = false;
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  private showError(message: string) {
    alert(message);
  }
}