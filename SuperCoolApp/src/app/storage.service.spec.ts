import { LocalStorageService } from './localStorageService';
import { TestBed, inject } from '@angular/core/testing';

import { StorageService } from './storage.service';

describe('StorageService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [StorageService, LocalStorageService]
    });
  });

  it('reads and writes JSON through the browser storage adapter', () => {
    const service = TestBed.inject(StorageService);
    const key = 'super-cool-app-test';
    localStorage.setItem(key, JSON.stringify({ name: 'previous' }));
    expect(service.get(key)).toEqual({ name: 'previous' });
    service.set(key, { name: 'updated' });
    expect(JSON.parse(localStorage.getItem(key))).toEqual({ name: 'updated' });
    service.remove(key);
    expect(service.get(key)).toBeNull();
  });

  it('should be created', inject([StorageService], (service: StorageService) => {
    expect(service).toBeTruthy();
  }));
});
