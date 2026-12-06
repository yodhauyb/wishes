const DATABASE_NAME = 'wishmaker-local-drafts';
const STORE_NAME = 'drafts';
const DRAFT_KEY = 'yodhaai_draft_surprise';

function openDraftDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable'));
      return;
    }

    const request = indexedDB.open(DATABASE_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) {
        request.result.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open local draft storage'));
  });
}

async function readIndexedDraft<T>(): Promise<T | null> {
  const database = await openDraftDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readonly');
    const request = transaction.objectStore(STORE_NAME).get(DRAFT_KEY);
    request.onsuccess = () => resolve((request.result as T | undefined) ?? null);
    request.onerror = () => reject(request.error || new Error('Could not read the local draft'));
    transaction.oncomplete = () => database.close();
    transaction.onerror = () => database.close();
  });
}

async function writeIndexedDraft(value: unknown): Promise<void> {
  const database = await openDraftDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).put(value, DRAFT_KEY);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error('Could not save the local draft'));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error('Local draft save was cancelled'));
    };
  });
}

export async function loadLocalDraft<T>(): Promise<T | null> {
  try {
    const draft = await readIndexedDraft<T>();
    if (draft) return draft;
  } catch {
    // Migrate older drafts and support browsers with restricted IndexedDB.
  }

  const legacyDraft = localStorage.getItem(DRAFT_KEY);
  if (!legacyDraft) return null;
  const parsed = JSON.parse(legacyDraft) as T;

  try {
    await writeIndexedDraft(parsed);
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // The next autosave will report an error if both storage options fail.
  }
  return parsed;
}

export async function saveLocalDraft(value: unknown): Promise<void> {
  try {
    await writeIndexedDraft(value);
    localStorage.removeItem(DRAFT_KEY);
  } catch (indexedDbError) {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(value));
    } catch {
      throw indexedDbError;
    }
  }
}

export async function clearLocalDraft(): Promise<void> {
  try {
    const database = await openDraftDatabase();
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readwrite');
      transaction.objectStore(STORE_NAME).delete(DRAFT_KEY);
      transaction.oncomplete = () => {
        database.close();
        resolve();
      };
      transaction.onerror = () => {
        database.close();
        reject(transaction.error || new Error('Could not clear the local draft'));
      };
    });
  } catch {
    // Clearing a draft should not block surprise creation.
  }
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Storage may be unavailable in privacy-restricted browser modes.
  }
}
