export function getStore<T>(key: string, fallback: T): T {
  const value = store.get(key);
  if (value === null || value === undefined) {
    return fallback;
  }

  return value as T;
}

export function setStore(key: string, value: unknown): void {
  store.set(key, value);
}
