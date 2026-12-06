/**
 * Capa de abstracción de persistencia para SANTIX COMPANY (Fase 1 - Local).
 * Diseñada con interfaces desacopladas para sustituir fácilmente por Firebase u otro backend en Fase 2.
 * Nota: No almacenar credenciales reales ni contraseñas en el almacenamiento local.
 */

export interface IStorageAdapter {
  getItem<T>(key: string, fallback: T): T;
  setItem<T>(key: string, value: T): void;
  removeItem(key: string): void;
}

class LocalStorageAdapter implements IStorageAdapter {
  private memoryFallback = new Map<string, string>();

  getItem<T>(key: string, fallback: T): T {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw) as T;
      }
      const mem = this.memoryFallback.get(key);
      return mem ? (JSON.parse(mem) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  setItem<T>(key: string, value: T): void {
    try {
      const serialized = JSON.stringify(value);
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, serialized);
      } else {
        this.memoryFallback.set(key, serialized);
      }
    } catch {
      // Fallback silencioso si la cuota local está llena
    }
  }

  removeItem(key: string): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
      this.memoryFallback.delete(key);
    } catch {
      // No-op
    }
  }
}

export const storageAdapter: IStorageAdapter = new LocalStorageAdapter();

export const STORAGE_KEYS = {
  CATALOGO: 'santix_catalogo_v1',
  CARRITO: 'santix_carrito_v1',
  USUARIO: 'santix_usuario_v1',
  CUPON: 'santix_cupon_v1',
  ADMIN_EXTRA: 'santix_admin_extra_v1',
  COMPARADOR: 'santix_comparador_v1',
  BUSQUEDAS_RECIENTES: 'santix_busquedas_v1',
} as const;
