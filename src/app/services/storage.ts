import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  async init() {
    console.log('Storage Service initialized');
  }

  async set(key: string, value: any): Promise<void> {
    try {
      await Preferences.set({
        key: key,
        value: JSON.stringify(value)
      });
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }

  async get(key: string): Promise<any> {
    try {
      const item = await Preferences.get({ key: key });
      return item.value ? JSON.parse(item.value) : null;
    } catch (error) {
      console.error('Error getting from storage:', error);
      return null;
    }
  }

  async remove(key: string): Promise<void> {
    try {
      await Preferences.remove({ key: key });
    } catch (error) {
      console.error('Error removing from storage:', error);
    }
  }

  async clear(): Promise<void> {
    try {
      await Preferences.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
}