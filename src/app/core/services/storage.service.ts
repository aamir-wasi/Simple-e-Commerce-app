import { Injectable } from '@angular/core';

/**
 * Thin wrapper around localStorage that never throws. Storage can be disabled,
 * full or contain hand-edited values, so callers receive `unknown` and validate it.
 */
@Injectable({ providedIn: 'root' })
export class StorageService {
  read(key: string): unknown {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? null : (JSON.parse(raw) as unknown);
    } catch {
      return null;
    }
  }

  write(key: string, value: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The app keeps working from memory when storage is unavailable.
    }
  }
}
