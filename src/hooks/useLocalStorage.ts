import { useCallback, useSyncExternalStore } from "react";
import type { Dispatch, SetStateAction } from "react";
import { STORAGE_KEYS, HISTORY_LIMIT } from "../constants/index";
import type { AnalysisResult, JournalRecord } from "../types";

type StoreUpdater<T> = T | ((previous: T) => T);

interface LocalStore<T> {
  value: T;
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => T;
  set: (nextValue: StoreUpdater<T>) => void;
  syncFromStorage: (event: StorageEvent) => void;
}

const stores = new Map<string, LocalStore<unknown>>();

function readStoredValue<T>(key: string, initialValue: T): T {
  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : initialValue;
  } catch (error) {
    console.error(`读取 localStorage [${key}] 错误:`, error);
    return initialValue;
  }
}

function getStore<T>(key: string, initialValue: T): LocalStore<T> {
  const existing = stores.get(key);
  if (existing) return existing as LocalStore<T>;

  const listeners = new Set<() => void>();
  const store: LocalStore<T> = {
    value: readStoredValue(key, initialValue),
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot() {
      return store.value;
    },
    set(nextValue) {
      const resolved =
        typeof nextValue === "function"
          ? (nextValue as (previous: T) => T)(store.value)
          : nextValue;
      store.value = resolved;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch (error) {
        console.error(`保存 localStorage [${key}] 错误:`, error);
      }
      listeners.forEach((listener) => listener());
    },
    syncFromStorage(event) {
      if (event.key === key) {
        store.value = readStoredValue(key, initialValue);
        listeners.forEach((listener) => listener());
      }
    },
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", store.syncFromStorage);
  }
  stores.set(key, store as LocalStore<unknown>);
  return store;
}

/**
 * Every component reading the same key sees the same reactive snapshot.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const store = getStore<T>(key, initialValue);
  const storedValue = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot
  );
  const setValue = useCallback(
    (value: SetStateAction<T>) => store.set(value),
    [store]
  );
  return [storedValue, setValue];
}

type HistoryInput = AnalysisResult & {
  imageData?: string;
  isSample?: boolean;
  sampleId?: string;
  imageAlt?: string;
};

export function useLearningHistory() {
  const [history, setHistory] = useLocalStorage<JournalRecord[]>(
    STORAGE_KEYS.LEARNING_HISTORY,
    []
  );

  const addHistory = useCallback(
    (record: HistoryInput): JournalRecord => {
      const timestamp = Date.now();
      const newRecord: JournalRecord = {
        ...record,
        id: `study-${timestamp}`,
        timestamp,
      };
      setHistory((previous) => [newRecord, ...previous].slice(0, HISTORY_LIMIT));
      return newRecord;
    },
    [setHistory]
  );

  const removeHistory = useCallback(
    (id: string) => {
      setHistory((previous) => previous.filter((item) => item.id !== id));
    },
    [setHistory]
  );

  const clearHistory = useCallback(() => setHistory([]), [setHistory]);

  const replaceHistory = useCallback(
    (records: JournalRecord[]) => setHistory(records),
    [setHistory]
  );

  return { history, addHistory, removeHistory, clearHistory, replaceHistory };
}

export function useWordCollection() {
  const [collection, setCollection] = useLocalStorage<JournalRecord[]>(
    STORAGE_KEYS.WORD_COLLECTION,
    []
  );

  const isCollected = useCallback(
    (word: string) => collection.some((item) => item.representative_word === word),
    [collection]
  );

  const addToCollection = useCallback(
    (wordData: JournalRecord) => {
      if (isCollected(wordData.representative_word)) return false;
      setCollection((previous) => [
        { ...wordData, collectedAt: Date.now() },
        ...previous,
      ]);
      return true;
    },
    [isCollected, setCollection]
  );

  const removeFromCollection = useCallback(
    (word: string) => {
      setCollection((previous) =>
        previous.filter((item) => item.representative_word !== word)
      );
    },
    [setCollection]
  );

  const toggleCollection = useCallback(
    (wordData: JournalRecord) => {
      if (isCollected(wordData.representative_word)) {
        removeFromCollection(wordData.representative_word);
        return false;
      }
      addToCollection(wordData);
      return true;
    },
    [isCollected, addToCollection, removeFromCollection]
  );

  const replaceCollection = useCallback(
    (records: JournalRecord[]) => setCollection(records),
    [setCollection]
  );

  return {
    collection,
    isCollected,
    addToCollection,
    removeFromCollection,
    toggleCollection,
    replaceCollection,
  };
}
