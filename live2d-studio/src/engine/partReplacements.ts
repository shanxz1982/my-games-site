/** Local-only part image replacements. Nothing in this module talks to a server. */

export interface PartAdjust {
  nudgeX: number;
  nudgeY: number;
  scale: number;
  replaced: boolean;
  previewUrl?: string;
}

export interface StoredPartReplacement {
  id: string;
  blob: Blob | null;
  nudgeX: number;
  nudgeY: number;
  scale: number;
}

const DB_NAME = 'shan-live2d-part-replacements';
const DB_VERSION = 1;
const STORE = 'parts';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('IndexedDB open failed'));
  });
}

function txDone(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('IndexedDB transaction failed'));
    tx.onabort = () => reject(tx.error ?? new Error('IndexedDB transaction aborted'));
  });
}

export async function loadAllReplacements(): Promise<StoredPartReplacement[]> {
  const db = await openDb();
  try {
    const tx = db.transaction(STORE, 'readonly');
    const req = tx.objectStore(STORE).getAll();
    const rows = await new Promise<StoredPartReplacement[]>((resolve, reject) => {
      req.onsuccess = () => resolve((req.result ?? []) as StoredPartReplacement[]);
      req.onerror = () => reject(req.error ?? new Error('IndexedDB read failed'));
    });
    await txDone(tx);
    return rows;
  } finally {
    db.close();
  }
}

export async function saveReplacement(row: StoredPartReplacement): Promise<void> {
  const db = await openDb();
  try {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(row);
    await txDone(tx);
  } finally {
    db.close();
  }
}

export async function deleteReplacement(id: string): Promise<void> {
  const db = await openDb();
  try {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).delete(id);
    await txDone(tx);
  } finally {
    db.close();
  }
}

export async function clearReplacements(): Promise<void> {
  const db = await openDb();
  try {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).clear();
    await txDone(tx);
  } finally {
    db.close();
  }
}

export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image decode failed'));
    img.src = src;
  });
}
