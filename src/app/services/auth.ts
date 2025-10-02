import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from './storage';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<any | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private storageService: StorageService) {
    this.loadStoredUser();
  }

  private async loadStoredUser() {
    const user = await this.storageService.get('currentUser');
    if (user) {
      this.currentUserSubject.next(user);
    }
  }

  async register(userData: { name: string; email: string; password: string }): Promise<boolean> {
    try {
      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        createdAt: new Date()
      };

      await this.storageService.set('currentUser', newUser);
      this.currentUserSubject.next(newUser);
      return true;
    } catch (error) {
      console.error('Error en registro:', error);
      return false;
    }
  }

  async login(email: string, password: string): Promise<boolean> {
    try {
      const user = {
        id: '1',
        name: 'Usuario Demo',
        email: email,
        createdAt: new Date()
      };

      await this.storageService.set('currentUser', user);
      this.currentUserSubject.next(user);
      return true;
    } catch (error) {
      console.error('Error en login:', error);
      return false;
    }
  }

  async logout(): Promise<void> {
    await this.storageService.remove('currentUser');
    this.currentUserSubject.next(null);
  }

  getCurrentUser() {
    return this.currentUser$;
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }
}