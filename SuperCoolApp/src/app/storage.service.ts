import { Injectable } from '@angular/core';
import { LocalStorageService } from './localStorageService';

@Injectable()
export class StorageService {
  constructor(public local: LocalStorageService) {}

  set(key: string, value: any) {
    this.local.writeObject(key, value);
  }

  remove(key: string) {
    this.local.remove(key);
  }

  get(key: string) {
    return this.local.readObject(key);
  }

  clear() {
    this.local.clear();
  }
}
