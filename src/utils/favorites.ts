/**
 * Hybrid Favorites System: localStorage (misafir) + IKAS (üye)
 * Kenzo pattern'i: Giriş yapmadan da favori eklenebilir
 */

const STORAGE_KEY = "retodi-favorite-products";

// localStorage'dan favori ID'leri al
export function getLocalFavoriteIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// localStorage'a favori ID ekle
export function addLocalFavorite(productId: string): void {
  if (typeof window === "undefined") return;
  try {
    const current = getLocalFavoriteIds();
    if (!current.includes(productId)) {
      current.push(productId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    }
  } catch (e) {
    console.error("addLocalFavorite error:", e);
  }
}

// localStorage'dan favori ID sil
export function removeLocalFavorite(productId: string): void {
  if (typeof window === "undefined") return;
  try {
    const current = getLocalFavoriteIds();
    const updated = current.filter((id) => id !== productId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("removeLocalFavorite error:", e);
  }
}

// localStorage'daki tüm favorileri temizle
export function clearLocalFavorites(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error("clearLocalFavorites error:", e);
  }
}

// localStorage favori ID kontrolü
export function isLocalFavorite(productId: string): boolean {
  return getLocalFavoriteIds().includes(productId);
}
