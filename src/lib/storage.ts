import { useCallback, useState } from 'react';

const KEY_FAVES = 'vibecoding:favorites';
const KEY_RECENT = 'vibecoding:recent';
/** Bump to invalidate all locally stored user state on next visit. */
const STORAGE_VERSION = '1';
const KEY_VERSION = 'vibecoding:version';

/**
 * Clears any state saved by older builds so a visitor always starts fresh
 * (no favourites, no history) until they act themselves.
 */
function ensureFreshStorage(): void {
  try {
    if (window.localStorage.getItem(KEY_VERSION) === STORAGE_VERSION) return;
    window.localStorage.removeItem(KEY_FAVES);
    window.localStorage.removeItem(KEY_RECENT);
    window.localStorage.setItem(KEY_VERSION, STORAGE_VERSION);
  } catch {
    /* storage unavailable - ignore */
  }
}

ensureFreshStorage();

function readList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function writeList(key: string, value: string[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable - ignore */
  }
}

/** Persistent favourites shared by catalog, prompts and model pages. */
export function useFavorites() {
  const [ids, setIds] = useState<string[]>(() => readList(KEY_FAVES));

  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev];
      writeList(KEY_FAVES, next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setIds([]);
    writeList(KEY_FAVES, []);
  }, []);

  const has = useCallback((id: string) => ids.includes(id), [ids]);

  return { ids, toggle, has, clear };
}

/** Recently viewed items (newest first, capped at 12). */
export function useRecent() {
  const [ids, setIds] = useState<string[]>(() => readList(KEY_RECENT));

  const push = useCallback((id: string) => {
    setIds((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, 12);
      writeList(KEY_RECENT, next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setIds([]);
    writeList(KEY_RECENT, []);
  }, []);

  return { ids, push, clear };
}
