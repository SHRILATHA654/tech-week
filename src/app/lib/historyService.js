
import {
  ref,
  push,
  set,
  onValue,
  update,
  remove
} from "firebase/database";

import { db } from "./firebase";

// CREATE: Save a checking result
export async function saveHistory(uid, record) {
  const historyRef = ref(db, `users/${uid}/history`);
  const newRecordRef = push(historyRef);

  await set(newRecordRef, {
    ...record,
    createdAt: Date.now()
  });

  return newRecordRef.key;
}

// READ: Get a user's checking history
export function listenToHistory(uid, callback) {
  const historyRef = ref(db, `users/${uid}/history`);

  return onValue(historyRef, (snapshot) => {
    const data = snapshot.val() || {};

    const records = Object.entries(data).map(([id, record]) => ({
      id,
      ...record
    }));

    callback(records);
  });
}

// UPDATE: Edit a saved record
export async function updateHistory(uid, recordId, updatedData) {
  const recordRef = ref(
    db,
    `users/${uid}/history/${recordId}`
  );

  await update(recordRef, updatedData);
}

// DELETE: Remove a saved record
export async function deleteHistory(uid, recordId) {
  const recordRef = ref(
    db,
    `users/${uid}/history/${recordId}`
  );

  await remove(recordRef);
}
