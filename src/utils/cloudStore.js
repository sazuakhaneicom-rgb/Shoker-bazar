import { collection, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase';

const COLLECTION_NAME = 'storeData';

/**
 * Subscribe to all documents in `storeData` for real-time public + admin sync.
 * Returns an unsubscribe function.
 */
export function subscribeCloudStore(onKeyUpdate) {
  if (!isFirebaseConfigured || !db) return () => {};

  return onSnapshot(
    collection(db, COLLECTION_NAME),
    (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === 'added' || change.type === 'modified') {
          const data = change.doc.data();
          if (data && 'value' in data) {
            onKeyUpdate(change.doc.id, data.value);
          }
        }
      });
    },
    (error) => {
      console.warn('Firestore sync error:', error);
    }
  );
}

/**
 * Persist a single store slice to Firestore `storeData/{key}`.
 * Strips undefined values so Firestore never rejects payloads.
 */
export async function saveCloudKey(key, value) {
  if (!isFirebaseConfigured || !db) return;
  try {
    const cleanValue = JSON.parse(JSON.stringify(value));
    await setDoc(doc(db, COLLECTION_NAME, key), {
      value: cleanValue,
      updatedAt: Date.now(),
    });
  } catch (error) {
    console.warn(`Failed to save "${key}" to Firestore:`, error);
  }
}
