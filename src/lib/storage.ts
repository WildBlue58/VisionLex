import { STORAGE_VERSION } from "../constants/index";

interface StoredEnvelope<T> {
  version: string;
  data: T;
  timestamp: number;
}

export function setStorageItem<T>(key: string, value: T): boolean {
  try {
    const item: StoredEnvelope<T> = {
      version: STORAGE_VERSION,
      data: value,
      timestamp: Date.now(),
    };
    localStorage.setItem(key, JSON.stringify(item));
    return true;
  } catch (error: unknown) {
    console.error(`设置存储 [${key}] 失败:`, error);
    return false;
  }
}

export function getStorageItem<T>(key: string, defaultValue: T | null = null): T | null {
  try {
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;
    const parsed = JSON.parse(item) as Partial<StoredEnvelope<T>>;
    if (parsed.version !== STORAGE_VERSION) return defaultValue;
    return parsed.data ?? defaultValue;
  } catch (error: unknown) {
    console.error(`读取存储 [${key}] 失败:`, error);
    return defaultValue;
  }
}

export function removeStorageItem(key: string): boolean {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error: unknown) {
    console.error(`删除存储 [${key}] 失败:`, error);
    return false;
  }
}

export function clearStorage(): boolean {
  try {
    localStorage.clear();
    return true;
  } catch (error: unknown) {
    console.error("清空存储失败:", error);
    return false;
  }
}

export function getAllStorageKeys(): string[] {
  return Object.keys(localStorage);
}

export function getStorageUsage(): { used: number; usedMB: string } {
  try {
    let total = 0;
    for (const key of Object.keys(localStorage)) {
      total += (localStorage.getItem(key) ?? "").length + key.length;
    }
    return { used: total, usedMB: (total / 1024 / 1024).toFixed(2) };
  } catch (error: unknown) {
    console.error("获取存储使用情况失败:", error);
    return { used: 0, usedMB: "0" };
  }
}
